import type { ComponentType } from "react";
import { PAGE_KEYS, type PageKey } from "@/seo/pages";

/** Cada página viaja en su propio archivo: solo se descarga la que se visita. */
type PageComponent = ComponentType<{ page: PageKey }>;

const FILES: Record<PageKey, string> = {
  home: "home",
  fineLine: "service",
  microRealism: "service",
  petPortraits: "service",
  gallery: "gallery",
  booking: "booking",
  academy: "academy",
  about: "about",
  care: "care",
  privacy: "legal",
  legal: "legal",
  refunds: "legal",
};

const importers = import.meta.glob<{ default: PageComponent }>("./*.tsx");
const loaded: Partial<Record<string, PageComponent>> = {};
const loading: Partial<Record<string, Promise<PageComponent>>> = {};

/** Ruta del módulo de una página, para que el prerender lo precargue en su HTML. */
export const pageModule = (key: PageKey) => `src/pages/${FILES[key]}.tsx`;

export const readyPage = (key: PageKey) => loaded[FILES[key]];

export function loadPage(key: PageKey): Promise<PageComponent> {
  const file = FILES[key];
  return (loading[file] ??= importers[`./${file}.tsx`]().then(
    (module) => (loaded[file] = module.default),
    (error) => {
      delete loading[file];
      throw error;
    },
  ));
}

export const loadAllPages = () => Promise.all(PAGE_KEYS.map(loadPage));
