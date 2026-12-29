import { type CSSProperties, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/shared/Reveal";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

const STEP = 36;

/** Fotos en cilindro: giran con el scroll y se pueden lanzar con el dedo o el ratón. */
export default function Orbit() {
  const lang = useLang();
  const copy = HOME[lang];
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = stage.current!;
    const list = ring.current!;
    const items = [...list.children] as HTMLElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let spin = 0;
    let speed = 0;
    let shown = NaN;
    let drag: { x: number; t: number } | null = null;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      if (!drag) {
        spin += speed;
        speed *= 0.95;
      }
      const along = still ? 0 : (r.top + r.height / 2) / window.innerHeight - 0.5;
      const goal = spin + along * 85;
      shown = Number.isNaN(shown) || still ? goal : shown + (goal - shown) * 0.14;
      list.style.setProperty("--a", `${shown.toFixed(2)}deg`);
      items.forEach((item, i) => {
        // Lo que mira al frente recibe la luz; lo que gira se hunde en negro.
        const facing = Math.cos(((shown + i * STEP) * Math.PI) / 180);
        item.style.setProperty("--o", Math.max(0.06, 0.2 + 0.8 * Math.max(0, facing) ** 1.6 - (facing < 0 ? 0.08 : 0)).toFixed(3));
      });
      if (drag || Math.abs(speed) > 0.01 || Math.abs(goal - shown) > 0.03) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      raf ||= requestAnimationFrame(tick);
    };
    const down = (e: PointerEvent) => {
      if (e.button) return;
      drag = { x: e.clientX, t: e.timeStamp };
      speed = 0;
      el.setPointerCapture(e.pointerId);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const delta = ((e.clientX - drag.x) / el.clientWidth) * 150;
      const dt = Math.max(1, e.timeStamp - drag.t);
      spin += delta;
      speed = speed * 0.6 + (delta / dt) * 16 * 0.4;
      drag = { x: e.clientX, t: e.timeStamp };
      wake();
    };
    const up = () => {
      if (still) speed = 0;
      drag = null;
      wake();
    };

    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-[var(--section)]">
      <div ref={stage} className="orbit pb-20 pt-10 md:pb-28">
        <ul ref={ring} aria-label={copy.stripLabel} className="orbit-ring">
          {copy.stripAlts.map((alt, i) => (
            <li key={alt} style={{ "--i": i } as CSSProperties}>
              <img
                src={`/img/ui/strip-${i + 1}.webp`}
                alt={alt}
                width={820}
                height={1093}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </li>
          ))}
        </ul>
      </div>
      <Reveal className="wrap flex flex-col items-center gap-6 text-center">
        <h2 className="headline">{copy.stripTitle}</h2>
        <Link to={pagePath("gallery", lang)} className="btn btn-line">
          {copy.galleryLink}
        </Link>
      </Reveal>
    </section>
  );
}
