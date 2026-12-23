import i18next from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import es from "./es";
import en from "./en";
import type { Lang } from "@/seo/pages";

export type { Lang };

/**
 * El idioma lo decide la URL (/en/... es inglés, el resto español), nunca el navegador:
 * Google rastrea con navegador en inglés y el prerender corre en Node, que también lo es.
 */
export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "es");

i18next.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: typeof window === "undefined" ? "es" : langFromPath(window.location.pathname),
  fallbackLng: "es",
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export function useLang(): Lang {
  return useTranslation().i18n.language as Lang;
}

export default i18next;
