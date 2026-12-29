import { type MouseEvent, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AuraScene from "@/components/aura/AuraScene";
import { setLogo } from "@/components/aura/engine";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

/** El formulario está al final de esta misma página: se salta directo, sin recorrerla entera. */
function toForm(e: MouseEvent) {
  e.preventDefault();
  document.getElementById("reserva")?.scrollIntoView({ behavior: "instant" });
  window.history.replaceState(window.history.state, "", "#reserva");
}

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
      src="/img/aura/hero.webp"
      alt={copy.heroAlt}
      width={1700}
      height={2125}
      priority
      label={t("hero.ariaLabel")}
      className="h-[140svh] [--fig:min(max(125vw,calc(100svh-12.5rem)),140vw,calc(100svh-9.5rem))]"
      figure="right-0 top-0 h-[var(--fig)] w-auto md:top-[-4svh] md:h-[min(112svh,76vw)] md:portrait:top-auto md:portrait:bottom-0 md:portrait:h-[112vw]"
    >
      <h1 className="absolute inset-0">
        {/* La firma de la marca, en cromo: la pinta el lienzo; sin WebGL queda la imagen. */}
        <span className="hero-logo absolute left-[var(--gutter)] top-[calc(var(--fig)*0.24)] block w-[min(41vw,calc(var(--fig)*0.34))] md:left-[4vw] md:top-[12svh] md:w-[min(50vw,86svh)]">
          <span ref={logo} className="block h-full w-full">
            <picture>
              <source media="(max-width: 767px)" srcSet="/img/aura/logo-m.webp" />
              <img src="/img/aura/logo.webp" alt="EFA Tattoo" width={1000} height={852} className="h-full w-full" />
            </picture>
          </span>
        </span>{" "}
        <span className="wrap absolute bottom-[6.75rem] left-0 block md:bottom-9">
          <span className="headline block max-w-[15ch]">{copy.heroLead}</span>{" "}
          <span className="copy mt-2 block md:mt-3">{copy.heroLine}</span>
        </span>
      </h1>
      <div className="wrap absolute inset-x-0 bottom-8 flex gap-3 md:left-auto">
        <a href="#reserva" onClick={toForm} className="btn flex-1 md:flex-none">
          {copy.bookCta}
        </a>
        <Link to={pagePath("academy", lang)} className="btn btn-line flex-1 md:flex-none">
          {copy.academyCta}
        </Link>
      </div>
    </AuraScene>
  );
}
