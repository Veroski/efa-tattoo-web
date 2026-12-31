import { BASE_URL, ogImage, pageCopy, publicUrl, type Lang, type PageKey } from "./pages";

const BUSINESS_ID = `${BASE_URL}/#business`;
const PERSON_ID = `${BASE_URL}/#enric`;
const INSTAGRAM = "https://www.instagram.com/efa_tattoo";

const STUDIO_NAME = "Summit Tattoo & Piercing Barcelona";

export const STUDIO_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Carrer de Bonavista, 8",
  addressLocality: "Barcelona",
  addressRegion: "Catalonia",
  postalCode: "08012",
  addressCountry: "ES",
};

const text = (lang: Lang, es: string, en: string) => (lang === "es" ? es : en);

export function businessNode(lang: Lang) {
  return {
    "@type": "TattooParlor",
    "@id": BUSINESS_ID,
    name: "EFA Tattoo",
    alternateName: "EFA Tattoo Barcelona",
    url: BASE_URL,
    logo: `${BASE_URL}/tattoo_transparent.webp`,
    image: ogImage("home", lang),
    description: text(
      lang,
      "Tatuajes en Summit Tattoo & Piercing Barcelona, en el barrio de Gràcia. Especialidad en fine line, microrealismo y retratos de mascotas. Tatuador: Enric.",
      "Tattoos at Summit Tattoo & Piercing Barcelona, in the Gràcia neighbourhood. Specialising in fine line, micro-realism and pet portraits. Tattoo artist: Enric.",
    ),
    address: STUDIO_ADDRESS,
    location: { "@type": "Place", name: STUDIO_NAME, address: STUDIO_ADDRESS },
    areaServed: { "@type": "City", name: "Barcelona" },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${STUDIO_NAME}, Carrer de Bonavista 8, 08012 Barcelona`,
    )}`,
    sameAs: [INSTAGRAM],
    priceRange: "€€€",
    founder: { "@id": PERSON_ID },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    makesOffer: (["fineLine", "microRealism", "petPortraits"] as const).map((key) => ({
      "@type": "Offer",
      itemOffered: { "@id": `${publicUrl(key, lang)}#service` },
    })),
  };
}

export function personNode(lang: Lang) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Enric",
    jobTitle: text(lang, "Tatuador", "Tattoo artist"),
    description: text(
      lang,
      "Tatuador en Barcelona especializado en fine line y microrealismo desde hace más de 8 años. Antes fue enfermero.",
      "Tattoo artist in Barcelona, specialising in fine line and micro-realism for over 8 years. Formerly a nurse.",
    ),
    url: publicUrl("about", lang),
    worksFor: { "@id": BUSINESS_ID },
    knowsAbout: [
      text(lang, "Tatuaje fine line", "Fine line tattooing"),
      text(lang, "Microrealismo", "Micro-realism"),
      text(lang, "Retratos de mascotas", "Pet portraits"),
      text(lang, "Formación de tatuadores", "Tattoo artist training"),
    ],
    sameAs: [INSTAGRAM],
  };
}

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export function breadcrumbNode(key: PageKey, name: string, lang: Lang) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: text(lang, "Inicio", "Home"), item: publicUrl("home", lang) },
      { "@type": "ListItem", position: 2, name, item: publicUrl(key, lang) },
    ],
  };
}

export function faqNode(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function homeSchema(lang: Lang, faqs: { question: string; answer: string }[]) {
  return graph(
    businessNode(lang),
    personNode(lang),
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "EFA Tattoo",
      inLanguage: ["es", "en"],
      publisher: { "@id": BUSINESS_ID },
    },
    faqNode(faqs),
  );
}

export function serviceSchema(
  key: PageKey,
  name: string,
  lang: Lang,
  faqs: { question: string; answer: string }[],
  images: { src: string; alt: string }[],
) {
  return graph(
    {
      "@type": "Service",
      "@id": `${publicUrl(key, lang)}#service`,
      name,
      serviceType: name,
      description: pageCopy(key, lang).description,
      url: publicUrl(key, lang),
      provider: businessNode(lang),
      areaServed: { "@type": "City", name: "Barcelona" },
      image: images.map(({ src, alt }) => ({
        "@type": "ImageObject",
        contentUrl: `${BASE_URL}${src}`,
        caption: alt,
      })),
    },
    personNode(lang),
    faqNode(faqs),
    breadcrumbNode(key, name, lang),
  );
}

export function aboutSchema(lang: Lang) {
  return graph(
    { "@type": "ProfilePage", url: publicUrl("about", lang), mainEntity: { "@id": PERSON_ID } },
    personNode(lang),
    businessNode(lang),
    breadcrumbNode("about", text(lang, "Sobre Enric", "About Enric"), lang),
  );
}

export function gallerySchema(lang: Lang) {
  return graph(
    {
      "@type": "ImageGallery",
      name: pageCopy("gallery", lang).title,
      description: pageCopy("gallery", lang).description,
      url: publicUrl("gallery", lang),
      author: { "@id": PERSON_ID },
    },
    personNode(lang),
    breadcrumbNode("gallery", text(lang, "Galería", "Gallery"), lang),
  );
}

export function careSchema() {
  return graph(
    {
      "@type": "Article",
      "@id": `${publicUrl("care", "es")}#article`,
      headline: "Cuidados de un tatuaje fine line, día a día",
      description: pageCopy("care", "es").description,
      url: publicUrl("care", "es"),
      image: ogImage("care", "es"),
      inLanguage: "es",
      author: { "@id": PERSON_ID },
      publisher: { "@id": BUSINESS_ID },
    },
    personNode("es"),
    breadcrumbNode("care", "Cuidados del tatuaje", "es"),
  );
}

export function breadcrumbSchema(key: PageKey, name: string, lang: Lang) {
  return graph(breadcrumbNode(key, name, lang));
}
