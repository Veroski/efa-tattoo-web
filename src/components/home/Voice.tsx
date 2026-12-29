import { type CSSProperties, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AuraScene from "@/components/aura/AuraScene";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

/** Enric, en sus palabras: la frase se enciende al ritmo del scroll y al final la firma. */
export default function Voice() {
  const lang = useLang();
  const copy = HOME[lang];
  const words = copy.quote.split(" ");
  const quote = useRef<HTMLParagraphElement>(null);
  const name = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = quote.current!;
    const section = el.closest("section")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // Empieza cuando la escena ya ocupa media pantalla y acaba antes de soltarla.
      const p = (vh * 0.4 - r.top) / (r.height - vh * 0.85);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const wake = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <AuraScene
      src="/img/aura/enric.webp"
      alt={copy.enricAlt}
      width={1589}
      height={2181}
      name={name}
      className="h-[210svh]"
      figure="left-1/2 top-[7svh] h-[60svh] w-auto -translate-x-1/2 md:left-[70%] md:top-[5svh] md:h-[104svh]"
    >
      <div className="wrap absolute inset-x-0 bottom-8 md:inset-y-0 md:flex md:max-w-[56%] md:flex-col md:justify-center">
        <p ref={quote} className="spoken" style={{ "--n": words.length } as CSSProperties}>
          {words.map((word, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </p>
        <h2 ref={name} className="script pl-[0.12em] mt-1 text-[min(17vw,5.5rem)] md:mt-4 md:text-[clamp(6rem,10vw,11rem)]">
          Enric
        </h2>
        <p className="lede max-w-[34ch]">
          {copy.enricLine}{" "}
          <Link to={pagePath("about", lang)} className="link !py-0">
            {copy.aboutLink}
          </Link>
        </p>
      </div>
    </AuraScene>
  );
}
