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
      width={2011}
      height={2212}
      priority
      label={t("hero.ariaLabel")}
      className="h-[140svh] [--fig:min(67svh,130vw,calc(100svh-15rem))]"
      figure="right-[-6vw] bottom-[11rem] h-[var(--fig)] w-auto md:right-0 md:top-auto md:bottom-0 md:h-[min(97svh,64vw)] md:portrait:h-[86vw]"
    >
      <h1 className="absolute inset-0">
        {/* La firma de la marca, en cromo: la pinta el lienzo; sin WebGL queda la imagen. */}
        <span className="hero-logo absolute left-[var(--gutter)] bottom-[calc(11rem+var(--fig)*0.55)] block w-[min(43vw,calc(var(--fig)*0.38))] md:bottom-auto md:left-[4vw] md:top-[12svh] md:w-[min(50vw,86svh)]">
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
