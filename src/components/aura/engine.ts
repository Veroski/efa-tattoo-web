/**
 * Un solo lienzo fijo detrás de toda la web: fondo de estudio, luz suave y cromo. Las escenas (AuraScene)
 * registran su foto y el lienzo la dibuja donde el CSS la ha colocado, así que el diseño
 * sigue mandando en el CSS y, si no hay WebGL, se ve la <img> de siempre.
 *
 * Cada escena se presenta igual que se tatúa: a media luz, la aguja recorre el dibujo y escribe
 * el nombre; después se encienden las luces y queda la tinta en la piel. Las piezas sombreadas no se
 * repasan: una luz recorre la piel y las va descubriendo, con la tinta siempre oscura.
 */
export interface Scene {
  section: HTMLElement;
  img: HTMLImageElement;
  /** Mapa del tatuaje: R = línea, G = orden en que se recorre. */
  ink?: string;
  /** Pieza sombreada: la descubre una luz y se dibuja sin realzar. */
  shaded?: boolean;
  /** Rótulo que se escribe sobre la figura: blanco en el fondo, tinta negra en la piel. */
  name?: HTMLElement | null;
}

interface Lettering {
  texture: WebGLTexture;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Slot {
  scene: Scene;
  texture: WebGLTexture | null;
  ink: WebGLTexture | null;
  loading: boolean;
  lettering: Lettering | null;
  since: number;
  /** Momento en que empieza la aguja; 0 mientras no ha llegado. */
  start: number;
}

const VERT = `#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v;out vec4 o;
uniform sampler2D texA,texB,logo,ink,name,order;
uniform vec2 res,light;uniform vec4 rectA,rectB,rectL,rectN;
uniform float wA,wB,wL,wN,needle,rise,riseB,pen,sign,sweep;uniform vec2 shaded;

float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}

// Las copias reducidas de una textura se ven a cuadros al ampliarlas; cuatro muestras a medio píxel las alisan.
vec4 soft(sampler2D s,vec2 u,float l){
  vec2 h=.5*exp2(l)/vec2(textureSize(s,0));
  return .25*(textureLod(s,u+h,l)+textureLod(s,u-h,l)+textureLod(s,u+vec2(h.x,-h.y),l)+textureLod(s,u+vec2(-h.x,h.y),l));
}
// Recorte con alfa premultiplicada, siempre a foco: al salir solo se apaga.
vec4 figure(sampler2D s,vec4 r,float w,float bias,vec2 px,out float halo,out vec2 uv){
  uv=vec2(-1.);if(w<=0.){halo=0.;return vec4(0.);}
  float k=1.-w;
  uv=(px-r.xy)/r.zw+vec2(0.,-k*.03);
  vec4 c=texture(s,uv,bias);
  vec2 g=(uv-vec2(.5,.42))*vec2(r.z/r.w*1.5,1.);
  halo=exp(-dot(g,g)*3.4)*w;
  return c*w;
}

float studio(vec3 r){
  float b=.05+.95*smoothstep(.02,.34,r.y)*(1.-smoothstep(.5,.95,r.y)*.72);
  b+=.8*exp(-pow((r.y-.18)/.08,2.))+.42*exp(-pow((r.y+.62)/.17,2.));
  return .16+.9*b*(.8+.32*r.x);
}

void main(){
  vec2 px=v*res;
  float s=min(res.x,res.y);

  float d=length(px-light)/s;
  float lamp=exp(-d*d*3.2);
  float lit=.96+.14*lamp;

  float hA,hB;vec2 uA,uB;
  vec4 A=figure(texA,rectA,wA,-.6*(1.-shaded.x),px,hA,uA),B=figure(texB,rectB,wB,-.6*(1.-shaded.y),px,hB,uB);
  float dimA=mix(.55,1.,rise),dimB=mix(.55,1.,riseB);
  // La luz cruza la pieza de lado a lado: multiplica la foto, nunca la aclara por encima de la tinta.
  if(shaded.x>.5&&wA>0.){
    float q=uA.x*.85+uA.y*.3,front=sweep*1.95-.25;
    float wake=1.-smoothstep(front-.42,front+.03,q);
    float beam=exp(-pow((q-front+.16)/.13,2.))*(1.-smoothstep(.8,1.,sweep));
    dimA=.07+.93*wake+.5*beam;
  }

  // Fondo de estudio: negro liso, un halo perlado detrás de la figura y otro que sigue a la luz.
  float glow=.02+.17*lamp+.42*(hA*mix(.4,1.,rise)+hB*mix(.4,1.,riseB));
  vec3 c=mix(vec3(.016,.016,.018),vec3(.42,.425,.435),clamp(glow,0.,1.));
  c=c*(1.-A.a)+A.rgb*lit*dimA;c=c*(1.-B.a)+B.rgb*lit*dimB;
  // La línea del tatuaje se enciende al paso de la aguja y se apaga cuando sube la luz.
  if(wA>0.&&rise<1.){
    vec2 k=texture(ink,uA).rg;
    float f=needle*1.08,done=smoothstep(f,f-.03,k.g)*(1.-rise);
    float tip=exp(-pow((k.g-f)/.035,2.))*(1.-rise);
    float glint=soft(ink,uA,3.).r;
    c+=vec3(.94,.96,1.)*wA*(k.r*(done*.8+tip*1.2)+glint*(done*.2+tip*1.1));
  }
  // Suelo y borde superior algo más oscuros para que el texto y el menú se lean.
  float base=1.-.5*smoothstep(.55,1.,v.y);c*=base;
  c*=1.-.72*smoothstep(130.,20.,px.y);

  if(wN>0.){
    vec2 u=(px-rectN.xy)/rectN.zw;
    vec2 b=step(vec2(0.),u)*step(u,vec2(1.));
    if(b.x*b.y>0.){
      float a=texture(name,u).r*smoothstep(0.,.06,pen*1.08-u.x-(u.y-.5)*.04)*wN;
      vec4 under=soft(texA,uA,2.);
      float skin=dot(under.rgb,vec3(.3333))*dimA*wA*base;
      float dark=smoothstep(.36,.46,skin);
      vec3 stroke=mix(vec3(.98),vec3(.02),dark);
      c=mix(c,stroke,a);
    }
  }

  if(wL>0.){
    vec2 u=(px-rectL.xy)/rectL.zw;
    vec2 b=step(vec2(0.),u)*step(u,vec2(1.));
    if(b.x*b.y>0.){
      vec3 l=vec3(texture(logo,u,1.6).rg,texture(logo,u).b);
      float od=texture(order,u).r,go=smoothstep(0.,.02,sign*1.03-od);
      float a=smoothstep(.25,.75,l.b)*wL*go;
      float bloom=soft(logo,u,4.).b*go;
      c*=1.-.4*soft(logo,u-vec2(.003,.01),4.).b*wL*go;
      if(a>0.){
        vec2 g=(l.rg*2.-1.)*1.02+.06*sin(u.yx*vec2(9.,7.));
        vec3 N=vec3(g,sqrt(max(.04,1.-dot(g,g))));
        vec3 R=reflect(vec3(0.,0.,-1.),N);
        vec2 dir=(light-px)/s;
        R.x+=dir.x*.55;R.y=-R.y-dir.y*.32+.14*sin(R.x*3.+5.);
        float h=studio(R)+lamp*.22;
        c=mix(c,vec3(h*1.12-.03),a);
      }
      c+=bloom*vec3(.06)*wL;
      c+=smoothstep(.15,.7,l.b)*exp(-pow((od-sign*1.03)/.012,2.))*step(sign,.999)*1.4;
    }
  }

  vec2 e=v-.5;
  c*=1.-dot(e,e)*.3;
  float gr=(hash(gl_FragCoord.xy)+hash(gl_FragCoord.yx+17.))*.5-.5;
  c+=gr*.008;
  o=vec4(max(c,0.),1.);
}`;

const TEXTURES = { logo: "/img/aura/logo-normal.webp", order: "/img/aura/logo-order.webp" };

const slots = new Map<Scene, Slot>();
let logoEl: HTMLElement | null = null;
let kick = () => {};

export function addScene(scene: Scene) {
  slots.set(scene, { scene, texture: null, ink: null, loading: false, lettering: null, since: 0, start: 0 });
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

  const names = "texA texB logo ink name order res light rectA rectB rectL rectN wA wB wL wN needle rise riseB pen sign sweep shaded".split(" ");
  const u = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));
  gl.uniform1i(u.texA, 1);
  gl.uniform1i(u.texB, 2);
  gl.uniform1i(u.logo, 3);
  gl.uniform1i(u.ink, 4);
  gl.uniform1i(u.name, 5);
  gl.uniform1i(u.order, 6);

  const upload = (source: TexImageSource, premultiply = false) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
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

  // Las fotos se descodifican fuera del hilo principal, para no frenar el scroll. Se comprueba antes que el
  // navegador entrega bien la transparencia; si no, se sube la <img> tal cual.
  const offThread = (async () => {
    const dot = document.createElement("canvas");
    dot.width = dot.height = 1;
    const ctx = dot.getContext("2d")!;
    ctx.fillStyle = "rgb(255 255 255 / 0.5)";
    ctx.fillRect(0, 0, 1, 1);
    const texture = upload(await createImageBitmap(dot, { premultiplyAlpha: "premultiply" }), true);
    const frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const pixel = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(frame);
    gl.deleteTexture(texture);
    return Math.abs(pixel[0] - 128) < 8;
  })().catch(() => false);
  const load = async (img: HTMLImageElement, premultiply = false) => {
    const bitmap = (await offThread)
      ? await createImageBitmap(img, { premultiplyAlpha: premultiply ? "premultiply" : "none" }).catch(() => null)
      : null;
    if (dead) return null;
    const texture = upload(bitmap ?? img, premultiply);
    bitmap?.close();
    return texture;
  };

  /** Deja lista una escena antes de que llegue a la pantalla. */
  const prepare = async (slot: Slot) => {
    const { img, ink } = slot.scene;
    if (slot.loading || !img.complete || !img.naturalWidth) return;
    slot.loading = true;
    const texture = await load(img, true);
    const alive = () => !dead && slots.get(slot.scene) === slot;
    if (!alive()) return gl.deleteTexture(texture);
    slot.texture = texture;
    // La portada releva a su <img>, ya visible; las que cargan más tarde entran con un fundido.
    slot.since = performance.now() - born < 1500 ? 0 : performance.now();
    poke();
    if (!ink) return;
    const map = new Image();
    map.src = ink;
    await map.decode().catch(() => {});
    if (!map.naturalWidth || !alive()) return;
    const drawing = await load(map);
    if (!alive()) return gl.deleteTexture(drawing);
    slot.ink = drawing;
    poke();
  };

  // El rótulo se dibuja con la tipografía y el sitio exactos que le da el CSS.
  const letter = (el: HTMLElement): Lettering | null => {
    const style = getComputedStyle(el);
    const range = document.createRange();
    range.selectNodeContents(el);
    const text = range.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    if (!text.width) return null;
    const size = parseFloat(style.fontSize);
    const pad = size * 0.7;
    const scale = Math.min(window.devicePixelRatio, 3, 4000 / (text.width + pad * 2));
    const paper = document.createElement("canvas");
    paper.width = Math.ceil((text.width + pad * 2) * scale);
    paper.height = Math.ceil((text.height + pad * 2) * scale);
    const ctx = paper.getContext("2d")!;
    ctx.fillRect(0, 0, paper.width, paper.height);
    ctx.scale(scale, scale);
    ctx.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
    ctx.fillStyle = "#fff";
    const m = ctx.measureText(el.textContent!);
    const drop = (text.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    ctx.fillText(el.textContent!, pad, pad + drop + m.fontBoundingBoxAscent);
    return {
      texture: upload(paper)!,
      x: text.left - box.left - pad,
      y: text.top - box.top - pad,
      width: text.width + pad * 2,
      height: text.height + pad * 2,
    };
  };
  const release = (slot: Slot) => {
    gl.deleteTexture(slot.texture);
    gl.deleteTexture(slot.ink);
    if (slot.lettering) gl.deleteTexture(slot.lettering.texture);
    slot.scene.name?.removeAttribute("data-inked");
    slot.texture = slot.ink = slot.lettering = null;
    slot.loading = false;
  };

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const base: Partial<Record<keyof typeof TEXTURES, WebGLTexture | null>> = {};
  let dead = false;
  let raf = 0;
  let last = 0;
  let busy = 0;
  /** Equipos justos: se baja la resolución solo mientras se hace scroll; en reposo, siempre a foco. */
  let struggling = false;
  let scrolled = 0;
  let sharpness = 1;
  let settled = false;
  let slow = 0;
  let width = 0;
  let height = 0;
  let born = 0;
  let signed = 0;
  let scriptReady = false;
  const light = { x: 0, y: 0 };
  let pointer: { x: number; y: number } | null = null;

  // Toda la densidad de la pantalla (los móviles llegan a 3x), con un tope de píxeles para monitores enormes.
  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio, 3, Math.sqrt(9e6 / (width * height || 1))) * sharpness;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    fit();
    for (const slot of slots.values()) {
      if (slot.lettering) gl.deleteTexture(slot.lettering.texture);
      slot.lettering = null;
    }
    poke();
  };

  const render = (now: number) => {
    born ||= now;
    const vh = window.innerHeight;
    const shown: { slot: Slot; cover: number; top: number; bottom: number }[] = [];
    for (const slot of slots.values()) {
      const r = slot.scene.section.getBoundingClientRect();
      const cover = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh;
      if (cover > -1.5 && !slot.texture) prepare(slot);
      if (cover > -1 && slot.scene.name && !slot.lettering && scriptReady) {
        slot.lettering = letter(slot.scene.name);
        if (slot.lettering) slot.scene.name.dataset.inked = "";
      }
      if (cover <= 0 || !slot.texture) continue;
      // La aguja espera a que la figura esté delante y a tener el dibujo; si tarda, empieza igual.
      if (!slot.start && cover > 0.62 && (slot.ink || !slot.scene.ink || now - slot.since > 1200)) slot.start = now;
      shown.push({ slot, cover, top: r.top, bottom: r.bottom });
    }
    shown.sort((a, b) => b.cover - a.cover);

    // Lámpara: sigue al puntero; sin ratón se queda quieta y el lienzo descansa.
    const goal = pointer ?? { x: width * 0.7, y: vh * 0.4 };
    const k = still.matches || now === born ? 1 : 0.055;
    light.x += (goal.x - light.x) * k;
    light.y += (goal.y - light.y) * k;
    settled = Math.abs(goal.x - light.x) + Math.abs(goal.y - light.y) < 0.5;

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
      gl.uniform1f(u[`w${key}`], smooth(0.46, 0.8, item.cover) * (still.matches ? 1 : smooth(0, 600, now - item.slot.since)));
    });

    const lead = shown[0]?.slot;
    const since = (slot?: Slot) => (still.matches ? 1e6 : slot?.start ? now - slot.start : 0);
    const age = since(lead);
    if (lead?.start && age < 2600) busy = now;
    bind(4, lead?.ink ?? black);
    gl.uniform1f(u.needle, smooth(0, 1200, age));
    gl.uniform1f(u.rise, smooth(500, 1500, age));
    gl.uniform1f(u.sweep, smooth(0, 2100, age));
    gl.uniform2f(u.shaded, lead?.scene.shaded ? 1 : 0, shown[1]?.slot.scene.shaded ? 1 : 0);
    gl.uniform1f(u.riseB, smooth(500, 1500, since(shown[1]?.slot)));
    gl.uniform1f(u.pen, smooth(100, 1600, age));
    const lettering = lead?.lettering;
    bind(5, lettering?.texture ?? black);
    gl.uniform1f(u.wN, lettering ? smooth(0.46, 0.76, shown[0].cover) : 0);
    if (lettering) {
      const at = lead.scene.name!.getBoundingClientRect();
      gl.uniform4f(u.rectN, at.left + lettering.x, at.top + lettering.y, lettering.width, lettering.height);
    }

    const box = logoEl?.getBoundingClientRect();
    const onScreen = box && box.bottom > 0 && box.top < vh;
    gl.uniform1f(u.wL, onScreen ? 1 : 0);
    if (onScreen && !signed) signed = now;
    if (onScreen && now - signed < 2600) busy = now;
    gl.uniform1f(u.sign, still.matches ? 1 : clamp((now - signed - 150) / 2300));
    if (onScreen) gl.uniform4f(u.rectL, box.left, box.top, box.width, box.height);

    gl.uniform2f(u.res, width, height);
    gl.uniform2f(u.light, light.x, light.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const ready = () => base.logo && base.order;

  const tick = (now: number) => {
    raf = 0;
    if (dead || document.hidden || !ready()) return;
    const gap = now - last;
    last = now;
    // En movimiento no se aprecia la densidad máxima: se dibuja a 2x (menos en equipos justos) y al parar, entera.
    const moving = now - scrolled < 250;
    const wanted = !moving ? 1 : struggling ? 0.6 : window.devicePixelRatio > 2 ? 0.67 : 1;
    if (wanted !== sharpness) {
      sharpness = wanted;
      fit();
    }
    render(now);

    if (moving && gap > 26 && gap < 400) slow += 1;
    else slow = Math.max(0, slow - 0.5);
    if (slow > 14) struggling = true;
    // Solo se sigue dibujando mientras algo cambia; en reposo no gasta nada.
    if (now - busy < 700 || !settled) raf ||= requestAnimationFrame(tick);
  };

  kick = () => {
    if (!raf && !dead) raf = requestAnimationFrame(tick);
  };
  const poke = () => {
    busy = performance.now();
    kick();
  };
  const onScroll = () => {
    scrolled = performance.now();
    poke();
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
    if (slot) release(slot);
  };
  const fail = (e: Event) => {
    e.preventDefault();
    stop();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", poke);
  // Una foto que termina de cargar no burbujea, pero sí se captura.
  document.addEventListener("load", poke, true);
  canvas.addEventListener("webglcontextlost", fail);

  (Object.keys(TEXTURES) as (keyof typeof TEXTURES)[]).forEach(async (key) => {
    const image = new Image();
    image.src = TEXTURES[key].replace(".webp", key === "logo" && window.innerWidth < 768 ? "-m.webp" : ".webp");
    await image.decode().catch(() => {});
    if (!image.naturalWidth) return;
    const texture = await load(image);
    if (!texture) return;
    base[key] = texture;
    bind(key === "logo" ? 3 : 6, texture);
    if (ready()) {
      document.documentElement.dataset.aura = "";
      poke();
    }
  });

  document.fonts.load('40px "Ballet"').finally(() => {
    scriptReady = true;
    poke();
  });

  function stop() {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", poke);
    document.removeEventListener("load", poke, true);
    delete document.documentElement.dataset.aura;
    for (const slot of slots.values()) release(slot);
    dropTexture = null;
    kick = () => {};
    gl!.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return stop;
}
