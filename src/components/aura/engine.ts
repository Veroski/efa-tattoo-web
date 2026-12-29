/**
 * Un solo lienzo fijo detrás de toda la web: penumbra cálida, luz de vela y bruma suave. Las escenas (AuraScene)
 * registran su foto y el lienzo la dibuja donde el CSS la ha colocado, así que el diseño
 * sigue mandando en el CSS y, si no hay WebGL, se ve la <img> de siempre.
 */
export interface Scene {
  section: HTMLElement;
  img: HTMLImageElement;
}

interface Slot {
  scene: Scene;
  texture: WebGLTexture | null;
  since: number;
}

const VERT = `#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v;out vec4 o;
uniform sampler2D smoke,texA,texB,logo;
uniform vec2 res,light;uniform vec4 rectA,rectB,rectL;
uniform float wA,wB,wL,t,scroll,seed;

float smk(vec2 p){return texture(smoke,p).r;}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}

// Recorte con alfa premultiplicada. Al salir se desenfoca y se posa como niebla, sin romperse.
vec4 figure(sampler2D s,vec4 r,float w,vec2 px,vec2 q,float n,out float halo){
  if(w<=0.){halo=0.;return vec4(0.);}
  float k=1.-w;
  vec2 uv=(px-r.xy)/r.zw+(q-.5)*k*.12+vec2(0.,-k*.03);
  vec4 c=texture(s,uv,k*2.5);
  halo=textureLod(s,clamp((uv-.5)*.82+.5,0.,1.),7.).a*w;
  return c*smoothstep(0.,.55,w*1.55-n*.55);
}

float studio(vec3 r){
  float b=.05+.95*smoothstep(.02,.34,r.y)*(1.-smoothstep(.5,.95,r.y)*.72);
  b+=.8*exp(-pow((r.y-.18)/.08,2.))+.42*exp(-pow((r.y+.62)/.17,2.));
  return .16+.9*b*(.8+.32*r.x);
}

void main(){
  vec2 px=v*res;
  float m=max(res.x,res.y),s=min(res.x,res.y);
  vec2 p=px/m+vec2(0.,scroll*.22/m);
  vec2 w=p*.42+vec2(t*.0035,-t*.0025);
  vec2 q=vec2(smk(w),smk(w.yx+vec2(.37,.71)));
  float n1=smk(p*.62+(q-.5)*.55+vec2(-t*.0045,t*.006));
  float n2=smk(p.yx*1.4+(q.yx-.5)*.6+vec2(t*.008,t*.005));
  float n=n1*.68+n2*.32;
  float fog=smoothstep(.3,.86,n);

  float d=length(px-light)/s;
  float lamp=exp(-d*d*3.2);
  float lit=.86+.2*lamp;

  float hA,hB,bA,bB;
  vec4 A=figure(texA,rectA,wA,px,q,n,hA),B=figure(texB,rectB,wB,px,q,n,hB);

  // Pared en penumbra: topo cálido, un resplandor detrás de la figura y otro que sigue a la luz.
  float glow=.2+.3*lamp+.42*(hA+hB)+.3*(fog-.35)+.12*(1.-v.y);
  vec3 c=mix(vec3(.135,.108,.096),vec3(.55,.43,.365),clamp(glow,0.,1.));
  c=c*(1.-A.a)+A.rgb*lit;c=c*(1.-B.a)+B.rgb*lit;
  // Suelo y borde superior algo más oscuros para que el texto y el menú se lean.
  c*=1.-.38*smoothstep(.55,1.,v.y);
  c*=1.-.45*smoothstep(110.,0.,px.y);

  if(wL>0.){
    vec2 u=(px-rectL.xy)/rectL.zw;
    vec2 b=step(vec2(0.),u)*step(u,vec2(1.));
    if(b.x*b.y>0.){
      vec3 l=vec3(texture(logo,u,1.6).rg,texture(logo,u).b);
      float a=smoothstep(.25,.75,l.b)*wL;
      float bloom=textureLod(logo,u,4.5).b;
      c*=1.-.3*textureLod(logo,u-vec2(.004,.012),3.).b*wL;
      if(a>0.){
        vec2 g=(l.rg*2.-1.)*1.02+(q-.5)*.34;
        vec3 N=vec3(g,sqrt(max(.04,1.-dot(g,g))));
        vec3 R=reflect(vec3(0.,0.,-1.),N);
        vec2 dir=(light-px)/s;
        R.x+=dir.x*.55;R.y=-R.y-dir.y*.32+.14*sin(R.x*3.+t*.25);
        float h=studio(R)+lamp*.22;
        c=mix(c,h*vec3(1.,.945,.89)+vec3(.05,.03,.02),a);
      }
      c+=bloom*vec3(.07,.055,.045)*wL;
    }
  }

  vec2 e=v-.5;
  c*=1.-dot(e,e)*.3;
  float gr=(hash(gl_FragCoord.xy+seed)+hash(gl_FragCoord.yx+seed+17.))*.5-.5;
  c+=gr*.045;
  o=vec4(max(c,0.),1.);
}`;

const TEXTURES = { smoke: "/img/aura/smoke.webp", logo: "/img/aura/logo-normal.webp" };

const slots = new Map<Scene, Slot>();
let logoEl: HTMLElement | null = null;
let kick = () => {};

export function addScene(scene: Scene) {
  slots.set(scene, { scene, texture: null, since: 0 });
  kick();
  return () => {
    dropTexture?.(scene);
    slots.delete(scene);
    kick();
  };
}
let dropTexture: ((scene: Scene) => void) | null = null;

export function setLogo(el: HTMLElement | null) {
  logoEl = el;
  kick();
}

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};

export function startAura(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    depth: false,
    powerPreference: "high-performance",
  });
  if (!gl) return () => {};

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (import.meta.env.DEV && !gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);

  const names = "smoke texA texB logo res light rectA rectB rectL wA wB wL t scroll seed".split(" ");
  const u = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));
  gl.uniform1i(u.smoke, 0);
  gl.uniform1i(u.texA, 1);
  gl.uniform1i(u.texB, 2);
  gl.uniform1i(u.logo, 3);

  const upload = (source: TexImageSource, wrap: number, premultiply = false) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    return texture;
  };
  const bind = (unit: number, texture: WebGLTexture | null) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
  };
  const black = gl.createTexture();
  bind(7, black);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const base: Partial<Record<keyof typeof TEXTURES, WebGLTexture | null>> = {};
  let dead = false;
  let raf = 0;
  let last = 0;
  let clock = 20;
  let busy = 0;
  let quality = 1;
  let slow = 0;
  let width = 0;
  let height = 0;
  let born = 0;
  const light = { x: 0, y: 0 };
  let pointer: { x: number; y: number } | null = null;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio, 1.5) * quality;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    busy = performance.now();
    kick();
  };

  const render = (now: number) => {
    born ||= now;
    const vh = window.innerHeight;
    const shown: { slot: Slot; cover: number; top: number; bottom: number }[] = [];
    for (const slot of slots.values()) {
      const r = slot.scene.section.getBoundingClientRect();
      const cover = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh;
      if (cover <= 0) continue;
      const { img } = slot.scene;
      if (!slot.texture) {
        if (!img.complete || !img.naturalWidth) continue;
        slot.texture = upload(img, gl.CLAMP_TO_EDGE, true);
        // La portada releva a su <img>, ya visible; las que cargan más tarde entran con un fundido.
        slot.since = now - born < 1000 ? 0 : now;
      }
      shown.push({ slot, cover, top: r.top, bottom: r.bottom });
    }
    shown.sort((a, b) => b.cover - a.cover);

    // Lámpara: sigue al puntero o, sin ratón, deriva sola.
    const drift = still.matches ? 0 : clock;
    const goal = pointer ?? {
      x: width * (0.58 + 0.2 * Math.sin(drift * 0.23)),
      y: vh * (0.36 + 0.16 * Math.sin(drift * 0.31 + 1)),
    };
    const k = still.matches || now === born ? 1 : 0.055;
    light.x += (goal.x - light.x) * k;
    light.y += (goal.y - light.y) * k;

    [
      ["A", 1],
      ["B", 2],
    ].forEach(([key, unit], i) => {
      const item = shown[i];
      bind(unit as number, item?.slot.texture ?? black);
      if (!item) return gl.uniform1f(u[`w${key}`], 0);
      const { scene } = item.slot;
      const r = scene.img.getBoundingClientRect();
      // La figura no viaja con el scroll: se queda quieta y se deshace.
      const hold = item.top > 0 ? item.top : item.bottom < vh ? item.bottom - vh : 0;
      const sway = still.matches ? 0 : 1;
      const dx = ((light.x / width) * 2 - 1) * -10 * sway;
      const dy = ((light.y / vh) * 2 - 1) * -7 * sway;
      gl.uniform4f(u[`rect${key}`], r.left + dx, r.top - hold * 0.88 + dy, r.width, r.height);
            // Con las dos escenas a medias no hay ninguna figura: primero se va una y luego llega la otra.
      gl.uniform1f(u[`w${key}`], smooth(0.5, 0.92, item.cover) * (still.matches ? 1 : smooth(0, 600, now - item.slot.since)));
    });

    const box = logoEl?.getBoundingClientRect();
    const onScreen = box && box.bottom > 0 && box.top < vh;
    gl.uniform1f(u.wL, onScreen ? 1 : 0);
    if (onScreen) gl.uniform4f(u.rectL, box.left, box.top, box.width, box.height);

    gl.uniform2f(u.res, width, height);
    gl.uniform2f(u.light, light.x, light.y);
    gl.uniform1f(u.t, clock);
    gl.uniform1f(u.scroll, window.scrollY % 100000);
    gl.uniform1f(u.seed, still.matches ? 0 : (Math.floor(now / 80) % 64) * 7.13);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    raf = 0;
    if (dead || document.hidden || !base.smoke || !base.logo) return;
    const gap = now - last;
    const active = now - busy < 500 || now - born < 2200;
    // En reposo el humo va a 30 fps: no se nota y gasta la mitad.
    if (!active && gap < 30) {
      raf = requestAnimationFrame(tick);
      return;
    }
    last = now;
    if (!still.matches) clock += Math.min(gap, 60) / 1000;
    render(now);

    if (active && gap > 26 && gap < 400) slow += 1;
    else slow = Math.max(0, slow - 0.5);
    if (slow > 14 && quality > 0.4) {
      quality *= 0.75;
      slow = 0;
      resize();
    }
    if (!still.matches || now - busy < 300) raf ||= requestAnimationFrame(tick);
  };

  kick = () => {
    if (!raf && !dead) raf = requestAnimationFrame(tick);
  };
  const poke = () => {
    busy = performance.now();
    kick();
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer = { x: e.clientX, y: e.clientY };
    poke();
  };
  const onLeave = () => {
    pointer = null;
  };
  dropTexture = (scene) => {
    const slot = slots.get(scene);
    if (slot?.texture) gl.deleteTexture(slot.texture);
  };
  const fail = (e: Event) => {
    e.preventDefault();
    stop();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener("scroll", poke, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", poke);
  // Una foto que termina de cargar no burbujea, pero sí se captura.
  document.addEventListener("load", poke, true);
  canvas.addEventListener("webglcontextlost", fail);

  (Object.keys(TEXTURES) as (keyof typeof TEXTURES)[]).forEach((key) => {
    const image = new Image();
    image.onload = () => {
      if (dead) return;
      base[key] = upload(image, key === "smoke" ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      bind(key === "smoke" ? 0 : 3, base[key]!);
      if (base.smoke && base.logo) {
        document.documentElement.dataset.aura = "";
        poke();
      }
    };
    image.src = TEXTURES[key];
  });

  function stop() {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("scroll", poke);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", poke);
    document.removeEventListener("load", poke, true);
    delete document.documentElement.dataset.aura;
    for (const slot of slots.values()) slot.texture = null;
    dropTexture = null;
    kick = () => {};
    gl!.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return stop;
}
