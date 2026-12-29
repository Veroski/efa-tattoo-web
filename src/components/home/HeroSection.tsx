import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

export default function HeroSection() {
  const { t } = useTranslation();
  const lang = useLang();
  const copy = HOME[lang];

  return (
    <section className="hero on-ink" aria-label={t("hero.ariaLabel")}>
      <div className="hero-stage">
        <picture>
          <source media="(min-width: 768px) and (min-aspect-ratio: 5/4)" srcSet="/img/ui/hero-wide.webp" />
          <img
            src="/img/ui/hero-tall.webp"
            alt={copy.heroAlt}
            width={1200}
            height={1500}
            fetchPriority="high"
            className="hero-photo"
          />
        </picture>
        <div className="hero-photo hero-fg" aria-hidden="true" />
        <div className="hero-shade" />

        <div className="hero-foot">
          <p className="script hero-script" aria-hidden="true">
            {copy.heroScript}
          </p>
          <h1>
            <span className="hero-name">
              EFA <br />
              TATTOO
            </span>{" "}
            <span className="hero-line title mt-5 block">{copy.heroLine}</span>
          </h1>
          <div className="hero-cta mt-5 flex gap-3">
            <Link to={pagePath("booking", lang)} className="btn flex-1">
              {copy.bookCta}
            </Link>
            <Link to={pagePath("academy", lang)} className="btn btn-line flex-1">
              {copy.academyCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
