import { type ReactNode, useRef } from "react";

/**
 * Tira horizontal. El dedo usa el scroll nativo; el ratón arrastra 1:1 y, al
 * soltar, sigue con la velocidad que llevaba.
 */
export default function DragStrip({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const strip = useRef<HTMLUListElement>(null);
  const drag = useRef({ x: 0, left: 0, id: -1, moved: false, trail: [] as { x: number; t: number }[], raf: 0 });

  const onPointerDown = (e: React.PointerEvent) => {
    const el = strip.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(drag.current.raf);
    drag.current = { x: e.clientX, left: el.scrollLeft, id: e.pointerId, moved: false, trail: [], raf: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = strip.current;
    const d = drag.current;
    if (!el || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 6) return;
      d.moved = true;
      // Con la captura en la lista, soltar encima de un botón no cuenta como clic.
      el.setPointerCapture(e.pointerId);
    }
    el.scrollLeft = d.left - (e.clientX - d.x);
    d.trail = [...d.trail.slice(-5), { x: e.clientX, t: performance.now() }];
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const el = strip.current;
    const d = drag.current;
    if (!el || d.id !== e.pointerId) return;
    d.id = -1;
    const now = performance.now();
    const first = d.trail[0];
    const last = d.trail.at(-1);
    // Si el ratón se paró antes de soltar no hay impulso.
    if (!d.moved || !first || !last || last.t === first.t || now - last.t > 60) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let v = -(last.x - first.x) / (last.t - first.t);
    let t = now;
    let x = el.scrollLeft;
    const glide = (n: number) => {
      const dt = Math.min(n - t, 32);
      t = n;
      x += v * dt;
      v *= Math.pow(0.9965, dt);
      el.scrollLeft = x;
      if (Math.abs(v) > 0.02) d.raf = requestAnimationFrame(glide);
    };
    d.raf = requestAnimationFrame(glide);
  };

  return (
    <ul
      ref={strip}
      tabIndex={0}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={() => cancelAnimationFrame(drag.current.raf)}
      className={`strip no-scrollbar flex cursor-grab select-none overflow-x-auto px-[var(--gutter)] focus-visible:-outline-offset-2 active:cursor-grabbing ${className}`}
    >
      {children}
    </ul>
  );
}
