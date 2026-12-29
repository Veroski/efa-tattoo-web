import type { Lang } from "@/seo/pages";

interface HomeContent {
  heroLine: string;
  /** Caligrafía decorativa que cruza la foto. */
  heroScript: string;
  heroAlt: string;
  enricAlt: string;
  serviceAlt: { fineLine: string; microRealism: string; petPortraits: string };
  stripTitle: string;
  stripAlts: string[];
  reviewAlt: string;
  reviewPrev: string;
  reviewNext: string;
  bookCta: string;
  academyCta: string;
  introTitle: string;
  intro: string[];
  aboutLink: string;
  servicesTitle: string;
  serviceText: { fineLine: string; microRealism: string; petPortraits: string };
  serviceLink: string;
  galleryLink: string;
  academyTitle: string;
  academyText: string;
  academyLink: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
}

export const HOME: Record<Lang, HomeContent> = {
  es: {
    heroLine: "Tatuajes fine line y microrealismo en Barcelona",
    heroScript: "Línea fina",
    heroAlt: "Mujer con una mariposa tatuada en el centro del cuello, trabajo de EFA Tattoo",
    enricAlt: "Enric, tatuador de EFA Tattoo, sentado en el estudio",
    serviceAlt: {
      fineLine: "Mujer de espaldas, con el pelo en movimiento y pequeños tatuajes de línea fina",
      microRealism: "Águila con las alas abiertas tatuada en el brazo",
      petPortraits: "Retrato de un husky con collar tatuado en la pierna",
    },
    stripTitle: "Trabajos hechos en el estudio",
    stripAlts: [
      "Espalda con varios tatuajes pequeños de línea fina",
      "Anubis en microrealismo",
      "Dragón de línea que ocupa toda la espalda",
      "Mariposa en microrealismo en el antebrazo",
      "Retrato de un bulldog francés en el antebrazo",
      "Espalda con tatuajes de línea fina repartidos",
      "Venus de Botticelli en el antebrazo",
      "Ojos en realismo a lo largo del antebrazo",
      "Retrato de un perro pequeño de orejas grandes",
      "Tatuaje vertical de línea fina en la columna",
    ],
    reviewAlt: "Cocodrilo en microrealismo tatuado en el brazo",
    reviewPrev: "Anterior",
    reviewNext: "Siguiente reseña",
    bookCta: "Pedir cita",
    academyCta: "Ver academia",
    introTitle: "Un tatuador, una idea y el tiempo que necesita",
    intro: [
      "EFA Tattoo es Enric, tatuador especializado en fine line y microrealismo en Barcelona. Trabaja con cita previa en el estudio Summit Tattoo & Piercing Barcelona, en Carrer de Bonavista, 8, en el barrio de Gràcia.",
      "Lleva más de 8 años tatuando y antes fue enfermero. Cada diseño se dibuja a medida para la persona y para la zona del cuerpo donde va a vivir.",
    ],
    aboutLink: "Conoce a Enric",
    servicesTitle: "Qué tatuamos",
    serviceText: {
      fineLine: "Frases, nombres, flores y símbolos con trazo muy delgado y limpio.",
      microRealism: "Retratos, arte, animales y objetos con sombra suave y detalle en pequeño formato.",
      petPortraits: "Tu perro o tu gato, dibujado a partir de tus fotos.",
    },
    serviceLink: "Ver tatuajes",
    galleryLink: "Ver la galería completa",
    academyTitle: "Curso de fine line para tatuadores",
    academyText:
      "Seminario presencial de 2 días en Barcelona, con un máximo de 4 alumnos y práctica en modelo real. Para tatuadores que ya tienen experiencia.",
    academyLink: "Ver el seminario",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        question: "¿Dónde está EFA Tattoo?",
        answer:
          "En el estudio Summit Tattoo & Piercing Barcelona, Carrer de Bonavista, 8, barrio de Gràcia, 08012 Barcelona. Atendemos solo con cita previa.",
      },
      {
        question: "¿Qué estilos de tatuaje hace Enric?",
        answer:
          "Fine line (línea fina), microrealismo, retratos de mascotas y proyectos grandes, siempre con diseño a medida.",
      },
      {
        question: "¿Cómo pido cita y cuánto cuesta?",
        answer:
          "Rellena el formulario con tu idea, la zona y tu disponibilidad. Te escribiremos por WhatsApp para hablar del diseño, la fecha y un presupuesto a medida. Enviar el formulario no confirma la reserva.",
      },
      {
        question: "¿Cómo se cuida un tatuaje fine line?",
        answer:
          "Los dos primeros días, solo agua y jabón unas 3 veces al día. A partir del tercero, añade una capa muy fina de crema después de cada lavado. Evita el sol directo, el mar y la piscina durante la primera semana.",
      },
      {
        question: "¿EFA Tattoo da cursos de tatuaje?",
        answer:
          "Sí. EFA Academy organiza en Barcelona un seminario de línea fina de 2 días para tatuadores con experiencia, con un máximo de 4 alumnos y práctica en modelo real.",
      },
    ],
  },
  en: {
    heroLine: "Fine line and micro-realism tattoos in Barcelona",
    heroScript: "Fine line",
    heroAlt: "Woman with a butterfly tattooed on the centre of her neck, by EFA Tattoo",
    enricAlt: "Enric, tattoo artist at EFA Tattoo, sitting in the studio",
    serviceAlt: {
      fineLine: "Woman seen from behind, hair in motion, with small fine line tattoos",
      microRealism: "Eagle with open wings tattooed on the upper arm",
      petPortraits: "Husky with a collar tattooed on the leg",
    },
    stripTitle: "Work done in the studio",
    stripAlts: [
      "Back with several small fine line tattoos",
      "Anubis in micro-realism",
      "Line dragon covering the whole back",
      "Micro-realism butterfly on the forearm",
      "French bulldog portrait on the forearm",
      "Back with scattered fine line tattoos",
      "Botticelli's Venus on the forearm",
      "Realistic eyes along the forearm",
      "Portrait of a small dog with big ears",
      "Vertical fine line tattoo on the spine",
    ],
    reviewAlt: "Micro-realism crocodile on the arm",
    reviewPrev: "Previous",
    reviewNext: "Next review",
    bookCta: "Book now",
    academyCta: "Academy",
    introTitle: "One artist, one idea and the time it needs",
    intro: [
      "EFA Tattoo is Enric, a tattoo artist specialising in fine line and micro-realism in Barcelona. He works by appointment at Summit Tattoo & Piercing Barcelona, Carrer de Bonavista, 8, in the Gràcia neighbourhood.",
      "He has been tattooing for over 8 years and was previously a nurse. Every design is drawn for the person wearing it and for the part of the body where it will live.",
    ],
    aboutLink: "Meet Enric",
    servicesTitle: "What we tattoo",
    serviceText: {
      fineLine: "Lettering, names, florals and symbols in very thin, clean lines.",
      microRealism: "Portraits, art, animals and objects with soft shading and small-scale detail.",
      petPortraits: "Your dog or cat, drawn from your own photos.",
    },
    serviceLink: "See tattoos",
    galleryLink: "See the full gallery",
    academyTitle: "Fine line course for tattoo artists",
    academyText:
      "A 2-day in-person seminar in Barcelona, with 4 students maximum and practice on a real model. For tattoo artists who already have experience.",
    academyLink: "See the seminar",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "Where is EFA Tattoo?",
        answer: "At Summit Tattoo & Piercing Barcelona, Carrer de Bonavista, 8, Gràcia, 08012 Barcelona. By appointment only.",
      },
      {
        question: "Which tattoo styles does Enric do?",
        answer: "Fine line, micro-realism, pet portraits and large-scale projects, always custom designed.",
      },
      {
        question: "How do I book and how much does it cost?",
        answer:
          "Fill in the form with your idea, placement and availability. We will message you on WhatsApp to discuss the design, the date and a custom quote. Sending the form does not confirm a booking.",
      },
      {
        question: "How do I take care of a fine line tattoo?",
        answer:
          "For the first two days, just wash with soap and water about 3 times a day. From day three, add a very thin layer of cream after each wash. Avoid direct sun, the sea and pools for the first week.",
      },
      {
        question: "Does EFA Tattoo teach courses?",
        answer:
          "Yes. EFA Academy runs a 2-day fine line seminar in Barcelona for experienced tattoo artists, with 4 students maximum and practice on a real model.",
      },
    ],
  },
};
