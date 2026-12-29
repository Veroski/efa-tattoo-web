import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/shared/Reveal";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

/** Imágenes reales de los seminarios, a sangre. Se cargan y se mueven solo cuando están a la vista. */
export default function Film() {
  const lang = useLang();
  const copy = HOME[lang];
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return el.pause();
        el.src ||= `/videos/film/studio${window.innerWidth < 768 ? ".mobile" : ""}.mp4`;
        // Si el navegador no deja reproducir solo (ahorro de batería), se queda el fotograma.
        el.play().catch(() => {});
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative h-svh min-h-[34rem] overflow-hidden md:h-[116svh]">
      <video
        ref={video}
        poster="/videos/film/studio.webp"
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        aria-label={copy.filmAlt}
        className="film absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_0%_85%,rgb(7_7_8/0.8),transparent)]" />
      <div className="wrap absolute inset-x-0 bottom-[14svh] flex flex-col items-start">
        <Reveal>
          <h2 className="script pl-[0.12em] text-[min(21vw,8rem)] md:text-[clamp(8rem,16vw,18rem)]">Academy</h2>
        </Reveal>
        <Reveal delay={120} className="mt-2">
          <p className="lede max-w-[34ch]">{copy.academyText}</p>
          <Link to={pagePath("academy", lang)} className="btn mt-6">
            {copy.academyLink}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
