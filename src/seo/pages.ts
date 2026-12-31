/**
 * Fuente única del SEO por página: rutas en cada idioma, title y description.
 * La usan las rutas de React (App.tsx), el prerender y el sitemap.
 */
export const BASE_URL = "https://www.efa-tattoo.com";

export type Lang = "es" | "en";

interface PageCopy {
  /** Ruta sin prefijo de idioma. En inglés se publica bajo /en. */
  path: string;
  title: string;
  description: string;
}

interface PageEntry {
  es: PageCopy;
  /** Las páginas sin versión inglesa solo existen en español. */
  en?: PageCopy;
  priority: number;
}

export const PAGES = {
  home: {
    priority: 1,
    es: {
      path: "/",
      title: "Tatuajes Fine Line y Microrealismo en Barcelona | EFA Tattoo",
      description:
        "Estudio de tatuaje en Gràcia, Barcelona. Enric diseña tatuajes fine line, microrealismo y retratos de mascotas a medida. Mira sus trabajos y pide cita.",
    },
    en: {
      path: "/",
      title: "Fine Line & Micro-Realism Tattoos in Barcelona | EFA Tattoo",
      description:
        "Tattoo studio in Gràcia, Barcelona. Enric designs custom fine line, micro-realism and pet portrait tattoos. See his work and request an appointment.",
    },
  },
  fineLine: {
    priority: 0.9,
    es: {
      path: "/tatuajes-fine-line-barcelona",
      title: "Tatuajes Fine Line en Barcelona · Línea Fina | EFA Tattoo",
      description:
        "Tatuajes fine line (línea fina) en Barcelona: frases, nombres, flores y piezas minimalistas diseñadas a medida por Enric en Gràcia. Fotos, dudas y cita.",
    },
    en: {
      path: "/fine-line-tattoo-barcelona",
      title: "Fine Line Tattoo in Barcelona · Custom Designs | EFA Tattoo",
      description:
        "Fine line tattoos in Barcelona: lettering, names, florals and minimalist pieces, custom designed by Enric in Gràcia. Photos, FAQ and appointments.",
    },
  },
  microRealism: {
    priority: 0.9,
    es: {
      path: "/tatuajes-microrealismo-barcelona",
      title: "Tatuajes de Microrealismo en Barcelona | EFA Tattoo",
      description:
        "Tatuajes de microrealismo en Barcelona: retratos, arte clásico, animales y objetos con todo el detalle en pequeño formato. Diseño a medida por Enric.",
    },
    en: {
      path: "/micro-realism-tattoo-barcelona",
      title: "Micro-Realism Tattoo in Barcelona | EFA Tattoo",
      description:
        "Micro-realism tattoos in Barcelona: portraits, classical art, animals and objects in fine detail at a small scale. Custom designs by Enric in Gràcia.",
    },
  },
  petPortraits: {
    priority: 0.8,
    es: {
      path: "/tatuajes-mascotas-barcelona",
      title: "Tatuajes de Mascotas en Barcelona · Perros y Gatos | EFA",
      description:
        "Tatuajes de mascotas en Barcelona: retratos de perros y gatos en microrealismo a partir de tu foto. Diseño a medida por Enric, EFA Tattoo, en Gràcia.",
    },
    en: {
      path: "/pet-portrait-tattoo-barcelona",
      title: "Pet Portrait Tattoo in Barcelona · Dogs & Cats | EFA",
      description:
        "Pet portrait tattoos in Barcelona: dogs and cats in micro-realism, drawn from your own photo. Custom designs by Enric at EFA Tattoo, Gràcia.",
    },
  },
  gallery: {
    priority: 0.8,
    es: {
      path: "/gallery",
      title: "Galería de Tatuajes Fine Line y Microrealismo | EFA Tattoo",
      description:
        "400 tatuajes de línea fina, microrealismo, proyectos grandes y retratos de mascotas hechos por Enric en EFA Tattoo, Barcelona.",
    },
    en: {
      path: "/gallery",
      title: "Fine Line & Micro-Realism Tattoo Gallery | EFA Tattoo",
      description:
        "400 fine line, micro-realism, large-scale and pet portrait tattoos by Enric at EFA Tattoo, Barcelona.",
    },
  },
  booking: {
    priority: 0.9,
    es: {
      path: "/tattoo",
      title: "Pedir Cita para Tatuarte en Barcelona | EFA Tattoo",
      description:
        "Pide cita para tu tatuaje fine line o de microrealismo en Gràcia, Barcelona. Cuéntanos tu idea y recibe un presupuesto a medida por WhatsApp.",
    },
    en: {
      path: "/tattoo",
      title: "Book a Tattoo Appointment in Barcelona | EFA Tattoo",
      description:
        "Request your fine line or micro-realism tattoo appointment in Gràcia, Barcelona. Tell us your idea and get a custom quote on WhatsApp.",
    },
  },
  academy: {
    priority: 0.9,
    es: {
      path: "/academy",
      title: "Curso de Tatuaje Fine Line en Barcelona | EFA Academy",
      description:
        "Seminario presencial de línea fina para tatuadores en Barcelona: 2 días, máximo 4 alumnos, práctica en modelo real, material y certificado incluidos.",
    },
    en: {
      path: "/academy",
      title: "Fine Line Tattoo Course in Barcelona | EFA Academy",
      description:
        "In-person fine line seminar for tattoo artists in Barcelona: 2 days, 4 students max, practice on a real model, materials and certificate included.",
    },
  },
  about: {
    priority: 0.7,
    es: {
      path: "/about",
      title: "Enric, Tatuador Fine Line en Barcelona | EFA Tattoo",
      description:
        "Enric fue enfermero antes que tatuador. Más de 8 años especializado en fine line y microrealismo en Barcelona. Conoce su historia y su forma de trabajar.",
    },
    en: {
      path: "/about",
      title: "Enric, Fine Line Tattoo Artist in Barcelona | EFA Tattoo",
      description:
        "Enric was a nurse before becoming a tattoo artist. Over 8 years specialising in fine line and micro-realism in Barcelona. Read his story.",
    },
  },
  care: {
    priority: 0.6,
    es: {
      path: "/cuidados-tatuaje",
      title: "Cuidados de un Tatuaje Fine Line, Día a Día | EFA Tattoo",
      description:
        "Cómo cuidar un tatuaje recién hecho: lavado, crema, sol, playa y piscina, qué evitar y señales de alarma. Guía paso a paso de EFA Tattoo Barcelona.",
    },
  },
  privacy: {
    priority: 0.2,
    es: {
      path: "/privacidad",
      title: "Política de Privacidad | EFA Tattoo Barcelona",
      description:
        "Política de privacidad de EFA Tattoo. Información sobre el tratamiento de datos personales conforme al RGPD.",
    },
  },
  legal: {
    priority: 0.2,
    es: {
      path: "/aviso-legal",
      title: "Aviso Legal | EFA Tattoo Barcelona",
      description:
        "Aviso legal de EFA Tattoo Barcelona. Condiciones de uso del sitio web, propiedad intelectual y normativa aplicable.",
    },
  },
  refunds: {
    priority: 0.2,
    es: {
      path: "/politica-devoluciones",
      title: "Política de Devoluciones | EFA Tattoo Barcelona",
      description:
        "Política de devoluciones y cancelaciones de EFA Tattoo y EFA Academy para la reserva de seminarios y sesiones.",
    },
  },
} satisfies Record<string, PageEntry>;

export type PageKey = keyof typeof PAGES;

const entries = PAGES as Record<PageKey, PageEntry>;
export const PAGE_KEYS = Object.keys(PAGES) as PageKey[];

export const pageEntry = (key: PageKey): PageEntry => entries[key];

/** Imagen que se ve al compartir el enlace. Las páginas sin imagen propia usan la de la portada. */
const WITH_IMAGE: PageKey[] = ["home", "fineLine", "microRealism", "petPortraits", "gallery", "booking", "academy", "about"];
export const ogImage = (key: PageKey, lang: Lang): string =>
  `${BASE_URL}/og/${WITH_IMAGE.includes(key) ? key : "home"}-${lang}.jpg`;

/** Metadatos de la página; si no hay versión inglesa se usa la española. */
export const pageCopy = (key: PageKey, lang: Lang): PageCopy => entries[key][lang] ?? entries[key].es;

/** Ruta para <Link>: relativa al idioma activo (el router ya añade /en). */
export const pagePath = (key: PageKey, lang: Lang): string => pageCopy(key, lang).path;

/** Ruta pública completa, con prefijo de idioma. */
export function publicPath(key: PageKey, lang: Lang): string {
  const copy = entries[key][lang];
  if (!copy) return entries[key].es.path;
  if (lang === "es") return copy.path;
  return copy.path === "/" ? "/en" : `/en${copy.path}`;
}

export const publicUrl = (key: PageKey, lang: Lang): string => `${BASE_URL}${publicPath(key, lang)}`;

/** Página que corresponde a una URL completa; sin resultado, es un 404. */
export function pageFromPath(pathname: string): PageKey | undefined {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return PAGE_KEYS.find((key) => publicPath(key, clean === "/en" || clean.startsWith("/en/") ? "en" : "es") === clean);
}

/** La misma página en el otro idioma, o la portada de ese idioma si no existe. */
export function translatedPath(pathname: string, from: Lang, to: Lang): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const key = PAGE_KEYS.find((k) => pagePath(k, from) === clean);
  return key && entries[key][to] ? publicPath(key, to) : publicPath("home", to);
}
