import { type ReactNode, useEffect, useRef } from "react";

const VERT = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;

// Mismo modelo de luz con el que se generó plate.webp, así que al activarse no se nota el cambio.
const FRAG = `precision highp float;
varying vec2 v;uniform sampler2D tex;uniform sampler2D grain;uniform vec2 res;uniform vec2 light;
const vec2 S=vec2(2000.,1250.);
void main(){
  float k=max(res.x/S.x,res.y/S.y);
  vec2 px=(vec2(v.x,1.-v.y)*res-res*.5)/k+S*.5;
  vec4 t=texture2D(tex,px/S);
  vec2 g=t.rg*2.-1.;if(dot(g,g)<.0006)g=vec2(0.);
  vec3 n=vec3(g,sqrt(max(0.,1.-dot(g,g))));
  vec3 L=normalize(vec3((light-px)/900.,.62));
  vec3 H=normalize(L+vec3(0.,0.,1.));
  float d=max(dot(n,L),0.);
  float x=(px.x-light.x)/620.;
  float up=smoothstep(.0,.08,t.b);
  float c=.30+.30*d+.20*exp(-x*x)+.55*pow(max(dot(n,H),0.),42.)*up;
  c-=.30*clamp(.1-dot(n,L),0.,1.);
  c+=(texture2D(grain,vec2(px.x/2600.,px.y/512.)).r-.5)*.17;
  gl_FragColor=vec4(vec3(c),1.);
}`;

function startLight(canvas: HTMLCanvasElement, section: HTMLElement) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return () => {};

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uLight = uniform("light");
  const uRes = uniform("res");
  gl.uniform1i(uniform("tex"), 0);
  gl.uniform1i(uniform("grain"), 1);

  // Cepillado: ruido estirado en horizontal.
  const N = 512;
  const grain = new Uint8Array(N * N);
  for (let y = 0; y < N; y++) {
    let a = 128;
    for (let x = -120; x < N; x++) {
      a += (Math.random() * 255 - a) * 0.035;
      if (x < 0) continue;
      grain[y * N + x] = Math.min(255, Math.max(0, 128 + (a - 128) * 2.1));
    }
  }
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, N, N, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, grain);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const REST = { x: 680, y: 125 };
  const light = { ...REST };
  const target = { ...REST };
  let raf = 0;
  let last = 0;
  let ready = false;
  let dead = false;

  const draw = () => {
    gl.uniform2f(uLight, light.x, light.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now: number) => {
    const dt = Math.min(now - last, 40);
    last = now;
    const k = 1 - Math.exp(-dt / 160);
    light.x += (target.x - light.x) * k;
    light.y += (target.y - light.y) * k;
    draw();
    raf = Math.hypot(target.x - light.x, target.y - light.y) > 0.6 ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (raf || !ready) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = section.getBoundingClientRect();
    const k = Math.max(r.width / 2000, r.height / 1250);
    target.x = (e.clientX - r.left - r.width / 2) / k + 1000;
    target.y = (e.clientY - r.top - r.height / 2) / k + 625;
    wake();
  };
  const onLeave = () => {
    Object.assign(target, REST);
    wake();
  };
  const resize = new ResizeObserver(() => {
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = Math.round(section.clientWidth * dpr);
    canvas.height = Math.round(section.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    if (ready) draw();
  });

  const image = new Image();
  image.onload = () => {
    if (dead) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    for (const [name, value] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, name, value);
    }
    ready = true;
    draw();
    canvas.style.opacity = "1";
  };
  image.src = "/img/ui/plate-normal.webp";

  resize.observe(section);
  section.addEventListener("pointermove", onMove);
  section.addEventListener("pointerleave", onLeave);
  return () => {
    dead = true;
    cancelAnimationFrame(raf);
    resize.disconnect();
    section.removeEventListener("pointermove", onMove);
    section.removeEventListener("pointerleave", onLeave);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

/** Placa de acero cepillado con «Academy» en relieve; con ratón, la luz sigue al puntero. */
export default function SteelPlate({ children, priority = false }: { children: ReactNode; priority?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    const host = holder.current;
    const fits = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!el || !host || !fits.matches) return;

    let stop = () => {};
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const canvas = document.createElement("canvas");
        canvas.className = "h-full w-full opacity-0 transition-opacity duration-500";
        host.append(canvas);
        stop = startLight(canvas, el);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
      host.replaceChildren();
    };
  }, []);

  return (
    <section
      ref={section}
      className="relative flex min-h-[44rem] flex-col justify-end overflow-hidden bg-[#8d8d8d] text-ink [--bg:#f3f3f3] [--fg:var(--ink)] lg:min-h-[max(62.5vw,40rem)]"
    >
      <picture>
        <source media="(min-width: 1024px)" srcSet="/img/ui/plate.webp" />
        <img
          src="/img/ui/plate-tall.webp"
          alt=""
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div ref={holder} aria-hidden="true" className="absolute inset-0" />
      <div className="wrap relative w-full pb-10 pt-[22rem] lg:pt-0">{children}</div>
    </section>
  );
}
