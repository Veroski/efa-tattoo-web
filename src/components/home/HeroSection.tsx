import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AuraScene from "@/components/aura/AuraScene";
import { setLogo } from "@/components/aura/engine";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

export default function HeroSection() {
  const { t } = useTranslation();
  const lang = useLang();
  const copy = HOME[lang];
  const logo = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setLogo(logo.current);
    return () => setLogo(null);
  }, []);

  return (
    <AuraScene
      src="/img/aura/back.webp"
      alt={copy.heroAlt}
      width={962}
      height={1470}
      priority
      label={t("hero.ariaLabel")}
      className="h-[140svh]"
      figure="left-1/2 top-[4svh] h-[64svh] w-auto -translate-x-1/2 md:left-auto md:right-[2vw] md:top-[-3svh] md:h-[112svh] md:translate-x-0"
    >
      <h1 className="absolute inset-0">
        {/* La firma de la marca, en cromo: la pinta el lienzo; sin WebGL queda la imagen. */}
        <span className="hero-logo absolute left-1/2 top-[52svh] block w-[min(70vw,30svh)] -translate-x-1/2 md:left-[4vw] md:top-[12svh] md:w-[min(50vw,86svh)] md:translate-x-0">
          <span ref={logo} className="block h-full w-full">
            <img src="/img/aura/logo.webp" alt="EFA Tattoo" width={1400} height={1193} className="h-full w-full" />
          </span>
        </span>{" "}
        <span className="lede wrap absolute bottom-[7.25rem] left-0 block max-w-[21rem] md:bottom-9 md:max-w-[24rem]">
          {copy.heroLine}
        </span>
      </h1>
      <div className="wrap absolute inset-x-0 bottom-8 flex gap-3 md:left-auto">
        <Link to={pagePath("booking", lang)} className="btn flex-1 md:flex-none">
          {copy.bookCta}
        </Link>
        <Link to={pagePath("academy", lang)} className="btn btn-line flex-1 md:flex-none">
          {copy.academyCta}
        </Link>
      </div>
    </AuraScene>
  );
}
