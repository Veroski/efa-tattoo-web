import type { Lang } from "@/seo/pages";

interface HomeContent {
  heroLine: string;
  bookCta: string;
  academyCta: string;
  introEyebrow: string;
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
    bookCta: "Pedir cita",
    academyCta: "Ver academia",
    introEyebrow: "El estudio",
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
    bookCta: "Book now",
    academyCta: "Academy",
    introEyebrow: "The studio",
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
