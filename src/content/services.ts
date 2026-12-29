import type { Lang, PageKey } from "@/seo/pages";

export type ServiceKey = Extract<PageKey, "fineLine" | "microRealism" | "petPortraits">;

export interface ServiceContent {
  name: string;
  /** Etiqueta corta para el menú. */
  menu: string;
  eyebrow: string;
  title: string;
  /** Respuesta directa a "qué es / quién lo hace / dónde": lo que citan buscadores e IA. */
  summary: string;
  sections: { title: string; body: string[] }[];
  galleryTitle: string;
  images: { src: string; alt: string }[];
  faqs: { question: string; answer: string }[];
}

const fl = (n: number) => `/img/Linea%20Fina/linea_fina_${n}.webp`;
const mr = (n: number) => `/img/Microrealismo/microrealismo_${n}.webp`;
const pet = (n: number) =>
  `/img/Retratos%20animales%20microrealismo/retratos_animales_microrealismo_${n}.webp`;

const es: Record<ServiceKey, ServiceContent> = {
  fineLine: {
    name: "Tatuajes fine line en Barcelona",
    menu: "Fine line",
    eyebrow: "Línea fina · Gràcia",
    title: "Tatuajes fine line en Barcelona",
    summary:
      "En EFA Tattoo, Enric hace tatuajes fine line (línea fina) en el barrio de Gràcia, en Barcelona. Lleva más de 8 años tatuando, está especializado en línea fina y microrealismo, y dibuja cada pieza a medida: frases, nombres, flores, símbolos y diseños minimalistas.",
    sections: [
      {
        title: "Qué es un tatuaje fine line",
        body: [
          "El fine line es un estilo que trabaja con trazos muy delgados, normalmente con una sola aguja o con agrupaciones muy pequeñas. El resultado es ligero y limpio, sin contornos gruesos ni grandes masas de negro.",
          "Que parezca sencillo no significa que lo sea: en una línea tan fina se nota cualquier temblor o exceso de profundidad. Por eso importan tanto el pulso, la tensión de la piel y saber cuándo un diseño necesita más aire.",
        ],
      },
      {
        title: "Ideas que funcionan bien en línea fina",
        body: [
          "El nombre de alguien, una fecha, una frase corta: en línea fina, algo muy pequeño puede decirlo todo. También ramas y flores, mariposas, símbolos pequeños y piezas verticales en la columna o el antebrazo.",
          "Si el diseño lleva mucho detalle en poco espacio, te propondremos ampliarlo o simplificarlo para que se siga leyendo bien con los años.",
        ],
      },
      {
        title: "Cómo trabajamos tu idea",
        body: [
          "Nos cuentas la idea, la zona del cuerpo y tu disponibilidad en el formulario. Enric la revisa y te escribe por WhatsApp para hablar del diseño, concretar fecha y darte un presupuesto a medida.",
          "Antes de tatuar, Enric fue enfermero. Esa formación se nota en la higiene, en el cuidado de la piel y en la calma con la que se hace cada sesión.",
        ],
      },
    ],
    galleryTitle: "Tatuajes fine line hechos por Enric",
    images: [
      { src: fl(10), alt: "Tatuaje fine line vertical en la columna, hecho en Barcelona" },
      { src: fl(3), alt: "Dos mariposas de línea fina tatuadas en la zona lumbar" },
      { src: fl(13), alt: "Frase en letra cursiva fine line en el antebrazo" },
      { src: fl(2), alt: "Brazos con varios tatuajes pequeños de línea fina" },
      { src: fl(15), alt: "Lettering fino en vertical en el antebrazo" },
      { src: fl(25), alt: "Tatuaje pequeño de texto en línea fina junto a la muñeca" },
      { src: fl(23), alt: "Palabra en letra manuscrita fine line en el muslo" },
      { src: fl(22), alt: "Frase de línea fina a lo largo de la espalda" },
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta un tatuaje fine line en Barcelona?",
        answer:
          "Depende del tamaño, el detalle y la zona del cuerpo. En EFA Tattoo damos un presupuesto a medida por WhatsApp después de ver tu idea; pedirlo no te compromete a reservar.",
      },
      {
        question: "¿Los tatuajes fine line se borran con el tiempo?",
        answer:
          "No desaparecen, pero todos los tatuajes cambian: la línea se suaviza y se ensancha un poco con los años. Una buena ejecución, un diseño con espacio suficiente, la hidratación y la protección solar ayudan a que se conserve bien.",
      },
      {
        question: "¿En qué zonas del cuerpo envejece mejor la línea fina?",
        answer:
          "Suelen conservarse mejor en zonas con poca fricción y poco sol, como el antebrazo interior, el brazo, las costillas o la espalda. En dedos, manos y pies se desgastan antes.",
      },
      {
        question: "¿Duele menos un tatuaje fine line?",
        answer:
          "Mucha gente lo encuentra más llevadero porque se usan agujas pequeñas y las sesiones suelen ser más cortas, pero depende de la zona y de cada persona.",
      },
      {
        question: "¿Dónde está el estudio?",
        answer:
          "En el estudio Summit Tattoo & Piercing Barcelona, Carrer de Bonavista, 8, en el barrio de Gràcia, 08012 Barcelona. Trabajamos siempre con cita previa.",
      },
    ],
  },
  microRealism: {
    name: "Tatuajes de microrealismo en Barcelona",
    menu: "Microrealismo",
    eyebrow: "Microrealismo · Gràcia",
    title: "Tatuajes de microrealismo en Barcelona",
    summary:
      "Enric, tatuador de EFA Tattoo en Gràcia (Barcelona), hace tatuajes de microrealismo: imágenes realistas en pequeño formato, con sombras suaves y mucho detalle. Retratos, obras de arte, animales, flores y objetos, siempre con un diseño a medida.",
    sections: [
      {
        title: "Qué es el microrealismo",
        body: [
          "El microrealismo (también escrito microrrealismo) lleva el realismo a un tamaño reducido. En lugar de apoyarse en contornos marcados, construye la imagen con sombras, contrastes y texturas muy finas.",
          "Funciona especialmente bien con fotografías, esculturas y cuadros, porque conserva el gesto y la luz de la imagen original: lo que te hace reconocer a alguien de un vistazo.",
        ],
      },
      {
        title: "El tamaño importa más de lo que parece",
        body: [
          "La tinta se expande ligeramente bajo la piel con los años. Si una cara o un paisaje se tatúan demasiado pequeños, los detalles acaban juntándose.",
          "Por eso Enric ajusta el tamaño, el contraste y la zona antes de empezar: el objetivo es que la pieza se entienda hoy y dentro de muchos años.",
        ],
      },
      {
        title: "Qué necesitas para pedir tu diseño",
        body: [
          "Una o varias imágenes de referencia con buena luz y nitidez, la zona del cuerpo y el tamaño aproximado. Puedes adjuntar la imagen en el formulario de cita.",
          "Con eso preparamos la propuesta y te damos un presupuesto a medida por WhatsApp.",
        ],
      },
    ],
    galleryTitle: "Microrealismo hecho por Enric",
    images: [
      { src: mr(2), alt: "Microrealismo de la Venus de Botticelli en el antebrazo" },
      { src: mr(25), alt: "Mariposa en microrealismo tatuada en el antebrazo" },
      { src: mr(21), alt: "Golondrina en microrealismo en el brazo" },
      { src: mr(23), alt: "Corazón anatómico atravesado por una espada, en el brazo" },
      { src: mr(16), alt: "Flor con serpiente tatuada en el centro del pecho" },
      { src: mr(18), alt: "Antebrazo con el Coliseo y un tiburón en realismo" },
      { src: mr(13), alt: "Serpiente con líneas geométricas en el antebrazo" },
      { src: mr(11), alt: "Los amantes de Magritte en microrealismo en el antebrazo" },
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre fine line y microrealismo?",
        answer:
          "El fine line dibuja con líneas muy delgadas; el microrealismo construye una imagen realista con sombras y texturas en pequeño formato. Se pueden combinar en una misma pieza.",
      },
      {
        question: "¿Cuál es el tamaño mínimo de un tatuaje de microrealismo?",
        answer:
          "Depende del detalle. Un objeto sencillo admite tamaños pequeños; una cara o una escena necesitan más espacio para seguir viéndose nítidas con los años. Lo valoramos con tu imagen de referencia.",
      },
      {
        question: "¿Se puede tatuar cualquier foto en microrealismo?",
        answer:
          "Casi cualquiera, siempre que sea nítida y tenga buen contraste. Si la foto no da suficiente información, te pediremos otra o adaptaremos el diseño.",
      },
      {
        question: "¿Cuánto cuesta un tatuaje de microrealismo en Barcelona?",
        answer:
          "El precio depende del tamaño, la complejidad y la zona. En EFA Tattoo recibes un presupuesto a medida por WhatsApp después de enviar tu idea.",
      },
    ],
  },
  petPortraits: {
    name: "Tatuajes de mascotas en Barcelona",
    menu: "Mascotas",
    eyebrow: "Retratos de perros y gatos",
    title: "Tatuajes de mascotas en Barcelona",
    summary:
      "En EFA Tattoo, en el barrio de Gràcia de Barcelona, Enric tatúa retratos de perros y gatos en microrealismo a partir de tu foto. Cada retrato se dibuja a medida para que, al mirarlo, sea tu mascota: su mirada, sus orejas, su expresión.",
    sections: [
      {
        title: "Que sea él, no un perro cualquiera",
        body: [
          "Lo que hace reconocible a tu mascota son los detalles: la caída de una oreja, una mancha, la forma de mirar. El diseño parte de esos rasgos, no de una plantilla de la raza.",
          "Se puede tatuar solo la cara, varias mascotas juntas o acompañar el retrato con su nombre, flores o un marco fino.",
        ],
      },
      {
        title: "Qué foto enviar",
        body: [
          "Una foto a la altura de sus ojos, con luz natural, enfocada y sin filtros. Si puedes, manda dos o tres: una para la expresión y otras para el pelaje y las manchas.",
          "Si tu mascota ya no está y solo tienes fotos antiguas, envíanoslas igualmente. Te diremos con sinceridad si dan para un retrato fiel o qué alternativa vemos.",
        ],
      },
      {
        title: "Tamaño y zona",
        body: [
          "El antebrazo y el brazo son zonas muy agradecidas porque son planas y estables. El tamaño se decide según el detalle del pelaje, para que el retrato se mantenga nítido con el paso del tiempo.",
        ],
      },
    ],
    galleryTitle: "Retratos de mascotas hechos por Enric",
    images: [
      { src: pet(1), alt: "Retrato de un golden retriever tatuado en el brazo" },
      { src: pet(2), alt: "Tatuaje de un bulldog francés junto al boceto original" },
      { src: pet(14), alt: "Retrato de un husky con collar tatuado en la pierna" },
      { src: pet(23), alt: "Retratos de dos perros y un gato en el antebrazo" },
      { src: pet(17), alt: "Dos perros en microrealismo tatuados en el antebrazo" },
      { src: pet(20), alt: "Retrato de un perro pequeño de orejas grandes en el antebrazo" },
      { src: pet(13), alt: "Retrato de un cachorro beagle en microrealismo" },
      { src: pet(3), alt: "Retrato grande de un perro sonriente en el hombro" },
    ],
    faqs: [
      {
        question: "¿Qué foto necesito para tatuarme a mi perro o a mi gato?",
        answer:
          "Una foto nítida, con luz natural y tomada a la altura de sus ojos. Dos o tres fotos distintas ayudan a captar mejor la expresión y el pelaje.",
      },
      {
        question: "¿Podéis tatuar a varias mascotas juntas?",
        answer:
          "Sí. Se pueden componer varios retratos en una misma pieza o hacerlos por separado para que combinen.",
      },
      {
        question: "¿Cuánto cuesta un tatuaje de mascota en Barcelona?",
        answer:
          "Depende del tamaño, del número de mascotas y del detalle del pelaje. Envíanos la foto con el formulario y te daremos un presupuesto a medida por WhatsApp.",
      },
    ],
  },
};

const en: Record<ServiceKey, ServiceContent> = {
  fineLine: {
    name: "Fine line tattoos in Barcelona",
    menu: "Fine line",
    eyebrow: "Fine line · Gràcia",
    title: "Fine line tattoos in Barcelona",
    summary:
      "At EFA Tattoo, Enric does fine line tattoos in the Gràcia neighbourhood of Barcelona. He has been tattooing for over 8 years, specialises in fine line and micro-realism, and draws every piece from scratch: lettering, names, florals, symbols and minimalist designs.",
    sections: [
      {
        title: "What is a fine line tattoo?",
        body: [
          "Fine line is a style built on very thin strokes, usually with a single needle or a very small grouping. The result is light and clean, without heavy outlines or large areas of black.",
          "It looks simple, but it is not: a line that thin shows every tremor and any excess depth. A steady hand, proper skin tension and knowing when a design needs more space all matter.",
        ],
      },
      {
        title: "Ideas that work well in fine line",
        body: [
          "Someone’s name, a date, a few words: in fine line, something very small can say it all. Also branches and flowers, butterflies, small symbols and vertical pieces along the spine or forearm.",
          "If a design packs too much detail into a small area, we will suggest making it larger or simpler so it still reads well years from now.",
        ],
      },
      {
        title: "How we work on your idea",
        body: [
          "Tell us your idea, the placement and your availability in the form. Enric reviews it and messages you on WhatsApp to discuss the design, set a date and give you a custom quote.",
          "Enric was a nurse before he became a tattoo artist. That training shows in the hygiene, the care for your skin and the calm pace of every session.",
        ],
      },
    ],
    galleryTitle: "Fine line tattoos by Enric",
    images: [
      { src: fl(10), alt: "Vertical fine line spine tattoo done in Barcelona" },
      { src: fl(3), alt: "Two fine line butterflies on the lower back" },
      { src: fl(13), alt: "Fine line script tattoo on the forearm" },
      { src: fl(2), alt: "Arms with several small fine line tattoos" },
      { src: fl(15), alt: "Delicate vertical lettering on the forearm" },
      { src: fl(25), alt: "Small fine line text tattoo near the wrist" },
      { src: fl(23), alt: "Handwritten fine line word on the thigh" },
      { src: fl(22), alt: "Fine line phrase running down the back" },
    ],
    faqs: [
      {
        question: "How much does a fine line tattoo cost in Barcelona?",
        answer:
          "It depends on size, detail and placement. At EFA Tattoo we send you a custom quote on WhatsApp after seeing your idea, with no obligation to book.",
      },
      {
        question: "Do fine line tattoos fade?",
        answer:
          "They do not disappear, but every tattoo changes: lines soften and widen slightly over the years. Good technique, a design with enough space, moisturising and sun protection help it age well.",
      },
      {
        question: "Where do fine line tattoos age best?",
        answer:
          "Usually in areas with little friction and sun, such as the inner forearm, upper arm, ribs or back. They wear faster on fingers, hands and feet.",
      },
      {
        question: "Do you speak English at the studio?",
        answer:
          "You can send your request through this English version of the site, and we will reply on WhatsApp to go over the design, dates and quote.",
      },
      {
        question: "Where is the studio?",
        answer:
          "At Summit Tattoo & Piercing Barcelona, Carrer de Bonavista, 8, in the Gràcia neighbourhood, 08012 Barcelona. We work by appointment only.",
      },
    ],
  },
  microRealism: {
    name: "Micro-realism tattoos in Barcelona",
    menu: "Micro-realism",
    eyebrow: "Micro-realism · Gràcia",
    title: "Micro-realism tattoos in Barcelona",
    summary:
      "Enric, tattoo artist at EFA Tattoo in Gràcia (Barcelona), does micro-realism tattoos: realistic images at a small scale, with soft shading and fine detail. Portraits, artworks, animals, flowers and objects, always custom designed.",
    sections: [
      {
        title: "What is micro-realism?",
        body: [
          "Micro-realism brings realism down to a small size. Instead of relying on strong outlines, it builds the image with shading, contrast and very fine texture.",
          "It works especially well with photographs, sculptures and paintings, because it keeps the gesture and light of the original: what makes you recognise someone at a glance.",
        ],
      },
      {
        title: "Size matters more than it seems",
        body: [
          "Ink spreads slightly under the skin over the years. If a face or a landscape is tattooed too small, its details end up merging.",
          "That is why Enric adjusts size, contrast and placement before starting: the piece should read clearly today and many years from now.",
        ],
      },
      {
        title: "What you need to request a design",
        body: [
          "One or more sharp, well-lit reference images, the placement and an approximate size. You can attach the image to the booking form.",
          "With that we prepare a proposal and send you a custom quote on WhatsApp.",
        ],
      },
    ],
    galleryTitle: "Micro-realism by Enric",
    images: [
      { src: mr(2), alt: "Micro-realism tattoo of Botticelli's Venus on the forearm" },
      { src: mr(25), alt: "Micro-realism butterfly on the forearm" },
      { src: mr(21), alt: "Micro-realism swallow on the arm" },
      { src: mr(23), alt: "Anatomical heart pierced by a sword on the upper arm" },
      { src: mr(16), alt: "Flower and snake tattoo on the sternum" },
      { src: mr(18), alt: "Forearm with the Colosseum and a shark in realism" },
      { src: mr(13), alt: "Snake with geometric lines on the forearm" },
      { src: mr(11), alt: "Magritte's The Lovers in micro-realism on the forearm" },
    ],
    faqs: [
      {
        question: "What is the difference between fine line and micro-realism?",
        answer:
          "Fine line draws with very thin lines; micro-realism builds a realistic image with shading and texture at a small scale. Both can be combined in one piece.",
      },
      {
        question: "What is the minimum size for a micro-realism tattoo?",
        answer:
          "It depends on the detail. A simple object can be small; a face or a scene needs more space to stay sharp over the years. We assess it with your reference image.",
      },
      {
        question: "Can any photo be turned into a micro-realism tattoo?",
        answer:
          "Almost any, as long as it is sharp and has good contrast. If the photo does not hold enough information, we will ask for another or adapt the design.",
      },
      {
        question: "How much does a micro-realism tattoo cost in Barcelona?",
        answer:
          "The price depends on size, complexity and placement. EFA Tattoo sends you a custom quote on WhatsApp after you submit your idea.",
      },
    ],
  },
  petPortraits: {
    name: "Pet portrait tattoos in Barcelona",
    menu: "Pet portraits",
    eyebrow: "Dog and cat portraits",
    title: "Pet portrait tattoos in Barcelona",
    summary:
      "At EFA Tattoo, in Barcelona's Gràcia neighbourhood, Enric tattoos micro-realism portraits of dogs and cats from your own photo. Each portrait is drawn from scratch so that when you look at it, it is your pet: the eyes, the ears, the expression.",
    sections: [
      {
        title: "Your pet, not just any dog",
        body: [
          "What makes your pet recognisable is in the details: the way an ear falls, a patch of colour, a certain look. The design starts from those features, not from a breed template.",
          "You can tattoo just the face, several pets together, or add a name, flowers or a thin frame.",
        ],
      },
      {
        title: "Which photo to send",
        body: [
          "A sharp, unfiltered photo taken at eye level in natural light. If you can, send two or three: one for the expression and others for the coat and markings.",
          "If your pet is no longer with you and you only have old photos, send them anyway. We will tell you honestly whether they allow a faithful portrait or what alternative we see.",
        ],
      },
      {
        title: "Size and placement",
        body: [
          "The forearm and upper arm work very well because they are flat and stable. We choose the size according to the detail in the coat, so the portrait stays sharp over time.",
        ],
      },
    ],
    galleryTitle: "Pet portraits by Enric",
    images: [
      { src: pet(1), alt: "Golden retriever portrait tattooed on the arm" },
      { src: pet(2), alt: "French bulldog tattoo next to the original sketch" },
      { src: pet(14), alt: "Husky with a collar tattooed on the leg" },
      { src: pet(23), alt: "Portraits of two dogs and a cat on the forearm" },
      { src: pet(17), alt: "Two micro-realism dogs tattooed on the forearm" },
      { src: pet(20), alt: "Portrait of a small dog with big ears on the forearm" },
      { src: pet(13), alt: "Beagle puppy portrait in micro-realism" },
      { src: pet(3), alt: "Large portrait of a smiling dog on the shoulder" },
    ],
    faqs: [
      {
        question: "What photo do I need for a pet portrait tattoo?",
        answer:
          "A sharp photo in natural light, taken at your pet's eye level. Two or three different photos help capture the expression and coat.",
      },
      {
        question: "Can you tattoo several pets together?",
        answer: "Yes. We can compose several portraits in one piece or do them separately so they match.",
      },
      {
        question: "How much does a pet tattoo cost in Barcelona?",
        answer:
          "It depends on the size, the number of pets and the detail in the coat. Send us the photo through the form and we will reply with a custom quote on WhatsApp.",
      },
    ],
  },
};

export const SERVICES: Record<Lang, Record<ServiceKey, ServiceContent>> = { es, en };
export const SERVICE_KEYS: ServiceKey[] = ["fineLine", "microRealism", "petPortraits"];
