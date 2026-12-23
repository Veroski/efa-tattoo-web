import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SERVICES, SERVICE_KEYS } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

export default function FooterStrip() {
  const { t } = useTranslation();
  const lang = useLang();
  const year = new Date().getFullYear();

  // Every key page links from every page — the internal-linking signal Google uses
  // to work out which subpages deserve sitelinks.
  const footerLinks = [
    { to: "/tattoo#reserva", label: t("footer.reservar") },
    { to: "/gallery", label: t("footer.galeria") },
    { to: "/about", label: t("footer.sobreEnric") },
    { to: "/academy", label: t("footer.academia") },
    { to: "/cuidados-tatuaje", label: t("footer.cuidados") },
  ];

  return (
    <footer className="border-t border-white/10 py-12 px-[4vw]">
      <div className="max-w-[1445px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <Link
            to="/"
            className="text-white/65 text-xs tracking-[0.4em] uppercase hover:text-white transition-colors"
            style={{ fontFamily: "var(--font-body)" }}
          >
            EFA Tattoo
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
          >
            {footerLinks.map((link, i) => (
              <span key={link.to} className="flex items-center gap-5">
                {i > 0 && (
                  <span className="text-white/20" aria-hidden="true">·</span>
                )}
                <Link
                  to={link.to}
                  className="text-white/70 text-label tracking-[0.3em] uppercase hover:text-white/80 transition-colors"
                >
                  {link.label}
                </Link>
              </span>
            ))}
            <span className="text-white/20" aria-hidden="true">·</span>
            <a
              href="https://instagram.com/efa_tattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 text-label tracking-[0.3em] uppercase hover:text-white/80 transition-colors"
            >
              Instagram
            </a>
          </nav>
        </div>

        <nav
          aria-label={t("footer.servicios")}
          className="mb-8 flex flex-col items-center justify-center gap-x-10 gap-y-3 text-sm md:flex-row"
        >
          {SERVICE_KEYS.map((key) => (
            <Link key={key} to={pagePath(key, lang)} className="text-white/70 transition-colors hover:text-white">
              {SERVICES[lang][key].name}
            </Link>
          ))}
        </nav>

        <address className="mb-8 text-center text-sm not-italic text-white/60">
          EFA Tattoo · Summit Tattoo &amp; Piercing Barcelona, Carrer de Bonavista, 8, Gràcia, 08012 Barcelona
        </address>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-t border-white/5 pt-6">
          <p className="text-white/60 text-label tracking-wide">
            {t("footer.copyright", { year })}
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              to="/privacidad"
              className="text-white/60 text-label tracking-[0.2em] uppercase hover:text-white/90 transition-colors"
            >
              {t("footer.privacidad")}
            </Link>
            <span className="text-white/15" aria-hidden="true">·</span>
            <Link
              to="/aviso-legal"
              className="text-white/60 text-label tracking-[0.2em] uppercase hover:text-white/90 transition-colors"
            >
              {t("footer.avisoLegal")}
            </Link>
            <span className="text-white/15" aria-hidden="true">·</span>
            <Link
              to="/politica-devoluciones"
              className="text-white/60 text-label tracking-[0.2em] uppercase hover:text-white/90 transition-colors"
            >
              {t("footer.devoluciones")}
            </Link>
            <span className="text-white/15" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-banner"))}
              className="text-white/60 text-label tracking-[0.2em] uppercase hover:text-white/90 transition-colors cursor-pointer"
            >
              {t("footer.cookies")}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
