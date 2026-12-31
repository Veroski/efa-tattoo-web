import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SERVICES, SERVICE_KEYS } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

const linkClass = "inline-block py-1.5 decoration-1 underline-offset-4 hover:underline";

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
  const legalLinks = [
    { to: "/privacidad", label: t("footer.privacidad") },
    { to: "/aviso-legal", label: t("footer.avisoLegal") },
    { to: "/politica-devoluciones", label: t("footer.devoluciones") },
  ];

  return (
    <footer className="veil pb-8 pt-16 md:pt-24">
      <img
        src="/img/aura/logo.webp"
        srcSet="/img/aura/logo-m.webp 560w, /img/aura/logo.webp 1000w"
        sizes="(max-width: 767px) 180px, 27vw"
        alt=""
        width={1400}
        height={1193}
        loading="lazy"
        className="mx-auto mb-16 w-[min(62vw,24rem)] md:mb-24"
      />
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-8">
        <address className="lede not-italic md:col-span-5">
          EFA Tattoo
          <br />
          Summit Tattoo &amp; Piercing Barcelona
          <br />
          Carrer de Bonavista, 8, Gràcia
          <br />
          08012 Barcelona
        </address>

        <nav aria-label={t("footer.servicios")} className="md:col-span-4">
          <ul>
            {SERVICE_KEYS.map((key) => (
              <li key={key}>
                <Link to={pagePath(key, lang)} className={linkClass}>
                  {SERVICES[lang][key].name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="grid grid-cols-2 gap-x-4">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://instagram.com/efa_tattoo" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Instagram
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="wrap mt-14 flex flex-col gap-x-8 gap-y-2 text-label text-white/70 md:mt-20 md:flex-row md:items-center md:justify-between">
        <p suppressHydrationWarning>{t("footer.copyright", { year })}</p>
        <nav aria-label="Legal" className="-ml-2 flex flex-wrap">
          {legalLinks.map((link) => (
            <Link key={link.to} to={link.to} className={`${linkClass} px-2`}>
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-banner"))}
            className={`${linkClass} cursor-pointer px-2`}
          >
            {t("footer.cookies")}
          </button>
        </nav>
      </div>

    </footer>
  );
}
