import i18next from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import type { Lang } from "@/seo/pages";

export type { Lang };

/**
 * El idioma lo decide la URL (/en/... es inglés, el resto español), nunca el navegador:
 * Google rastrea con navegador en inglés y el prerender corre en Node, que también lo es.
 */
export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "es");

/** Descarga solo los textos del idioma pedido. Hay que esperarla antes del primer render. */
export async function setLanguage(lang: Lang) {
  if (!i18next.isInitialized) {
    await i18next.use(initReactI18next).init({
      resources: {},
      lng: lang,
      fallbackLng: false,
      interpolation: { escapeValue: false },
      returnObjects: true,
    });
  }
  if (!i18next.hasResourceBundle(lang, "translation")) {
    const copy = lang === "en" ? await import("./en") : await import("./es");
    i18next.addResourceBundle(lang, "translation", copy.default);
  }
  await i18next.changeLanguage(lang);
}

export function useLang(): Lang {
  return useTranslation().i18n.language as Lang;
}
