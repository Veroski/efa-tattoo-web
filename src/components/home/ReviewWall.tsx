import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HOME } from "@/content/home";
import { GOOGLE_REVIEWS } from "@/content/reviews";
import { useLang } from "@/i18n";

const PICKS = GOOGLE_REVIEWS.filter((review) => [1, 4, 2, 6].includes(review.id));

export default function ReviewWall() {
  const { t } = useTranslation();
  const copy = HOME[useLang()];
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((i) => (i + step + PICKS.length) % PICKS.length);

  return (
    <section className="on-paper relative isolate overflow-hidden">
      <div className="wrap flex flex-col gap-10 pb-12 pt-20 md:relative md:min-h-[min(84vw,72rem)] md:pt-24">
        <div className="flex flex-col gap-2 md:text-white md:mix-blend-difference">
          <h2 className="title">{t("booking.reviewsTitle")}</h2>
          <p>{t("booking.reviewsSubtitle")}</p>
        </div>

        {/* Todas ocupan la misma celda: la altura no salta al cambiar de reseña. */}
        <div className="grid max-w-[64rem] md:text-white md:mix-blend-difference" aria-live="polite">
          {PICKS.map((review, i) => (
            <figure
              key={review.id}
              inert={i !== index}
              className={`col-start-1 row-start-1 transition-[opacity,filter,visibility] ease-out ${
                i === index ? "visible opacity-100 duration-500" : "invisible opacity-0 blur-[6px] duration-200"
              }`}
            >
              <blockquote
                lang="es"
                className="text-[clamp(1.75rem,4.1vw,4.25rem)] font-[600] leading-[0.98] tracking-[-0.055em] [text-wrap:pretty]"
              >
                {review.text}
              </blockquote>
              <figcaption className="mt-5 text-lg font-[560] tracking-[-0.02em]">{review.name}</figcaption>
            </figure>
          ))}
        </div>

        <div className="flex gap-3">
          <button type="button" className="btn btn-line" onClick={() => move(-1)}>
            {copy.reviewPrev}
          </button>
          <button type="button" className="btn" onClick={() => move(1)}>
            {copy.reviewNext}
          </button>
        </div>
      </div>
      <img
        src="/img/ui/reviews.webp"
        alt={copy.reviewAlt}
        width={1650}
        height={2200}
        loading="lazy"
        decoding="async"
        className="aspect-square w-full object-cover object-[100%_62%] md:absolute md:inset-0 md:-z-10 md:aspect-auto md:h-full md:object-[100%_38%]"
      />
    </section>
  );
}
