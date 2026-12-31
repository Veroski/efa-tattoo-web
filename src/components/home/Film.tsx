import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/shared/Reveal";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

/** Tres tomas en paralelo: cada una se ve a su tamaño real, sin ampliar, y así no pierde definición. */
const TAKES = ["practica", "sala", "aguja"];

/** Imágenes reales de los seminarios. Se cargan y se mueven solo cuando están a la vista. */
export default function Film() {
  const lang = useLang();
  const copy = HOME[lang];
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const el = target as HTMLVideoElement;
          if (!isIntersecting) return el.pause();
          el.poster ||= `/videos/film/${el.dataset.take}.webp`;
          if (still) return;
          el.src ||= `/videos/film/${el.dataset.take}.mp4`;
          // Si el navegador no deja reproducir solo (ahorro de batería), se queda el fotograma.
          el.play().catch(() => {});
        }),
      { rootMargin: "60% 0px" },
    );
    strip.current!.querySelectorAll("video").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="veil py-[var(--section)]">
      <Reveal className="wrap relative z-10">
        <h2 className="script pl-[0.12em] text-[min(21vw,8rem)] md:text-[clamp(8rem,16vw,18rem)]">Academy</h2>
      </Reveal>
      <div ref={strip} role="img" aria-label={copy.filmAlt} className="mt-4 grid gap-1.5 md:mt-2 md:grid-cols-3">
        {TAKES.map((take, i) => (
          <video
            key={take}
            data-take={take}
            width={1080}
            height={960}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="none"
            className={`aspect-[9/8] w-full object-cover ${i ? "hidden md:block" : ""}`}
          />
        ))}
      </div>
      <Reveal delay={120} className="wrap mt-8 flex flex-col items-start gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
        <p className="lede max-w-[44ch]">{copy.academyText}</p>
        <Link to={pagePath("academy", lang)} className="btn shrink-0">
          {copy.academyLink}
        </Link>
      </Reveal>
    </section>
  );
}
