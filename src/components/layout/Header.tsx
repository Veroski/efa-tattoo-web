import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SERVICES, SERVICE_KEYS } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath, translatedPath } from "@/seo/pages";

const INSTAGRAM = "https://instagram.com/efa_tattoo";

export default function Header() {
  const { t } = useTranslation();
  const lang = useLang();
  const { pathname } = useLocation();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onCover, setOnCover] = useState(pathname === "/");
  const [onPaper, setOnPaper] = useState(false);
  const [offerEnglish, setOfferEnglish] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    {
      label: t("nav.tattoo"),
      href: "/tattoo",
      children: [
        ...SERVICE_KEYS.map((key) => ({ label: SERVICES[lang][key].menu, href: pagePath(key, lang) })),
        { label: t("nav.gallery"), href: "/gallery" },
        { label: t("nav.reservar"), href: "/tattoo" },
      ],
    },
    { label: t("nav.academy"), href: "/academy" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setOnCover(pathname === "/" && window.scrollY < window.innerHeight * 0.45);
      // Sobre la lámina blanca del formulario, la cabecera pasa a tinta.
      const paper = document.querySelector(".paper")?.getBoundingClientRect();
      setOnPaper(Boolean(paper && paper.top < 34 && paper.bottom > 34));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // La URL manda, así que a quien navega en otro idioma se le ofrece el inglés sin redirigirle.
  useEffect(() => {
    setOfferEnglish(lang === "es" && !/^(es|ca|gl|eu)\b/i.test(navigator.language));
  }, [lang]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    // Si la pantalla pasa a escritorio con el menú abierto, no debe quedar el scroll bloqueado.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // <a> normal: cambiar de idioma cambia de URL y deja un enlace rastreable a cada versión.
  const langToggle = (
    <div className="flex items-center">
      {(["es", "en"] as const).map((code) => (
        <a
          key={code}
          href={translatedPath(pathname, lang, code)}
          hrefLang={code}
          lang={code}
          aria-label={code === "es" ? "ES, español" : "EN, English"}
          aria-current={lang === code ? "true" : undefined}
          className={`px-2 py-3 decoration-1 underline-offset-[5px] hover:underline ${lang === code ? "underline" : ""}`}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );

  const atTop = !scrolled && !open;

  return (
    <header data-scrolled={scrolled && !open} data-cover={onCover && !open} data-paper={onPaper && !open} className="head-fade fixed inset-x-0 top-0 z-50 text-[0.9375rem] font-[480]">
      <nav className="wrap relative z-10 flex h-[var(--header-h)] items-center justify-between" aria-label="EFA Tattoo">
        <Link to="/" className="py-1">
          <img src="/img/aura/mark.webp" alt="EFA Tattoo" width={360} height={280} className="mark h-11 w-auto" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                to={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`block py-3 decoration-1 underline-offset-[5px] hover:underline ${
                  isActive(item.href) ? "underline" : ""
                }`}
              >
                {item.label}
              </Link>

              {item.children && (
                <div
                  className="glass invisible absolute -left-5 top-full w-max rounded-2xl origin-top-left scale-[0.97] py-2 opacity-0
                    transition-[opacity,transform,visibility] duration-150 ease-out
                    group-focus-within:visible group-focus-within:scale-100 group-focus-within:opacity-100
                    group-hover:visible group-hover:scale-100 group-hover:opacity-100"
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block px-5 py-2 decoration-1 underline-offset-4 hover:underline focus-visible:-outline-offset-2"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
          <li>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("nav.instagramLabel")}
              className="block py-3 decoration-1 underline-offset-[5px] hover:underline"
            >
              Instagram
            </a>
          </li>
          <li className="-mr-2">{langToggle}</li>
        </ul>

        <div className="flex items-center gap-3 lg:hidden">
          {langToggle}
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 cursor-pointer px-2 py-3"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? t("nav.close") : t("nav.menu")}
          </button>
        </div>
      </nav>

      {offerEnglish && atTop && (
        <p className="wrap -mt-2 text-right">
          <a href={translatedPath(pathname, "es", "en")} hrefLang="en" lang="en" className="link">
            View this site in English
          </a>
        </p>
      )}

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 overflow-y-auto bg-[rgb(14_14_16/0.86)] backdrop-blur-2xl pt-[var(--header-h)] transition-[clip-path,visibility] lg:hidden ${
          open
            ? "visible duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)] [clip-path:inset(0)]"
            : "invisible duration-[260ms] ease-out [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="wrap flex min-h-full flex-col gap-1 pb-10 pt-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="display block py-2"
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="mb-4 mt-1 grid grid-cols-2 gap-x-4">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <Link to={child.href} onClick={() => setOpen(false)} className="copy block py-2">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="mt-auto pt-8">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="link">
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
