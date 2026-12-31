import type { Lang } from "@/seo/pages";

interface HomeContent {
  heroLead: string;
  heroLine: string;
  heroAlt: string;
  enricAlt: string;
  serviceAlt: { fineLine: string; microRealism: string; petPortraits: string };
  stripTitle: string;
  stripLabel: string;
  stripAlts: string[];
  reviewAlt: string;
  reviewPrev: string;
  reviewNext: string;
  bookCta: string;
  academyCta: string;
  intro: string;
  quote: string;
  enricLine: string;
  filmAlt: string;
  formTitle: string;
  formText: string;
  aboutLink: string;
  servicesTitle: string;
  serviceText: { fineLine: string; microRealism: string; petPortraits: string };
  serviceLink: string;
  galleryLink: string;
  academyText: string;
  academyLink: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
}

export const HOME: Record<Lang, HomeContent> = {
  es: {
    heroLead: "Lleva en la piel lo que más quieres.",
    heroLine: "Tatuajes fine line y microrealismo en Barcelona",
    heroAlt: "El tatuador de EFA Tattoo, de perfil y con gorra negra, dibuja un lettering en una tableta",
    enricAlt: "Enric, tatuador de EFA Tattoo, sentado en el estudio",
    serviceAlt: {
      fineLine: "Mujer de espaldas con pequeños tatuajes de línea fina repartidos",
      microRealism: "La Creación de Adán de Miguel Ángel, tatuada en microrealismo en el bíceps",
      petPortraits: "Retrato de un golden retriever tatuado en el brazo",
    },
    stripTitle: "Detrás de cada uno hay alguien",
    stripLabel: "Trabajos hechos en el estudio",
    stripAlts: [
      "Espalda con varios tatuajes pequeños de línea fina",
      "Golondrina en microrealismo en el brazo",
      "Dragón de línea que ocupa toda la espalda",
      "Mariposa en microrealismo en el antebrazo",
      "Retrato de un bulldog francés en el antebrazo",
      "Espalda con tatuajes de línea fina repartidos",
      "Anubis en microrealismo en la espalda",
      "Rosa en microrealismo en el antebrazo",
      "Retrato de un perro pequeño de orejas grandes",
      "Tatuaje vertical de línea fina en la columna",
    ],
    reviewAlt: "Mariposa en microrealismo tatuada en el antebrazo",
    reviewPrev: "Anterior",
    reviewNext: "Siguiente reseña",
    bookCta: "Pedir cita",
    academyCta: "Ver academia",
    intro:
      "Tatuador de fine line y microrealismo en Barcelona. Más de 8 años tatuando y, antes, enfermero. Cada diseño se dibuja a medida.",
    quote: "Para mí, un tatuaje nunca es solo tinta. Es una historia, un recuerdo, una persona o una etapa de vida.",
    enricLine: "Fue enfermero antes que tatuador. Primero te escucha y después dibuja.",
    filmAlt: "Alumnos tatuando durante un seminario de EFA Academy",
    formTitle: "Cuéntame tu historia",
    formText: "A quién o qué quieres llevar contigo y qué significa para ti. Te respondemos por WhatsApp para hablar del diseño, la fecha y el presupuesto.",
    aboutLink: "Conoce a Enric",
    servicesTitle: "Qué tatuamos",
    serviceText: {
      fineLine: "Su nombre, una fecha, la frase que siempre te decía.",
      microRealism: "Esa foto que siempre vuelves a mirar, en tu piel y con todo su detalle.",
      petPortraits: "Quien te espera siempre en la puerta, contigo a todas partes.",
    },
    serviceLink: "Ver tatuajes",
    galleryLink: "Ver la galería completa",
    academyText:
      "Alguien llevará tu línea toda la vida. Dos días en Barcelona para afinarla, con 4 alumnos como máximo y modelo real. Para tatuadores con experiencia.",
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
    heroLead: "Carry what you love most on your skin.",
    heroLine: "Fine line and micro-realism tattoos in Barcelona",
    heroAlt: "The EFA Tattoo artist in profile, wearing a black cap, drawing lettering on a tablet",
    enricAlt: "Enric, tattoo artist at EFA Tattoo, sitting in the studio",
    serviceAlt: {
      fineLine: "Woman seen from behind with small scattered fine line tattoos",
      microRealism: "Michelangelo’s Creation of Adam, tattooed in micro-realism on the biceps",
      petPortraits: "Golden retriever portrait tattooed on the arm",
    },
    stripTitle: "There is someone behind each one",
    stripLabel: "Work done in the studio",
    stripAlts: [
      "Back with several small fine line tattoos",
      "Micro-realism swallow on the arm",
      "Line dragon covering the whole back",
      "Micro-realism butterfly on the forearm",
      "French bulldog portrait on the forearm",
      "Back with scattered fine line tattoos",
      "Micro-realism Anubis on the back",
      "Micro-realism rose on the forearm",
      "Portrait of a small dog with big ears",
      "Vertical fine line tattoo on the spine",
    ],
    reviewAlt: "Micro-realism butterfly on the forearm",
    reviewPrev: "Previous",
    reviewNext: "Next review",
    bookCta: "Book now",
    academyCta: "Academy",
    intro:
      "Fine line and micro-realism tattoo artist in Barcelona. Over 8 years tattooing and, before that, a nurse. Every design is drawn to measure.",
    quote: "To me, a tattoo is never just ink. It is a story, a memory, a person or a chapter of life.",
    enricLine: "He was a nurse before he was a tattoo artist. First he listens, then he draws.",
    filmAlt: "Students tattooing during an EFA Academy seminar",
    formTitle: "Tell me your story",
    formText: "Who or what you want to carry with you, and what it means to you. We reply on WhatsApp about the design, the date and the price.",
    aboutLink: "Meet Enric",
    servicesTitle: "What we tattoo",
    serviceText: {
      fineLine: "Their name, a date, the words they always said to you.",
      microRealism: "The photo you keep going back to, on your skin, down to the last detail.",
      petPortraits: "The one always waiting at the door, with you everywhere you go.",
    },
    serviceLink: "See tattoos",
    galleryLink: "See the full gallery",
    academyText:
      "Someone will wear your line for life. Two days in Barcelona to refine it, with 4 students maximum and a real model. For experienced tattoo artists.",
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
