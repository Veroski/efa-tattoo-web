import { useState } from "react";
import { useTranslation } from "react-i18next";
import AuraScene from "@/components/aura/AuraScene";
import { HOME } from "@/content/home";
import { GOOGLE_REVIEWS } from "@/content/reviews";
import { useLang } from "@/i18n";

const PICKS = GOOGLE_REVIEWS.filter((review) => [8, 1, 4, 2].includes(review.id)).sort(
  (a, b) => Number(b.id === 8) - Number(a.id === 8),
);

export default function ReviewWall() {
  const { t } = useTranslation();
  const copy = HOME[useLang()];
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((i) => (i + step + PICKS.length) % PICKS.length);

  return (
    <AuraScene
      src="/img/aura/butterfly.webp"
      alt={copy.reviewAlt}
      width={1193}
      height={1943}
      className="h-[130svh]"
      figure="left-[64%] top-[-8svh] h-[58svh] w-auto -translate-x-1/2 md:left-[16%] lg:left-[27%] md:top-[-4svh] md:h-[112svh]"
    >
      <div className="wrap absolute inset-x-0 bottom-9 flex flex-col gap-6 md:inset-y-0 md:left-[50%] lg:left-[46%] md:justify-center md:gap-8">
        <h2 className="copy">
          {t("booking.reviewsTitle")}
          <span className="block">{t("booking.reviewsSubtitle")}</span>
        </h2>
        {/* Todas ocupan la misma celda: la altura no salta al cambiar de reseña. */}
        <div className="grid max-w-[34rem] items-end md:items-start" aria-live="polite">
          {PICKS.map((review, i) => (
            <figure
              key={review.id}
              inert={i !== index}
              className={`col-start-1 row-start-1 transition-[opacity,filter,visibility] ease-out ${
                i === index ? "visible opacity-100 duration-700" : "invisible opacity-0 blur-[10px] duration-300"
              }`}
            >
              <blockquote lang="es" className="headline [text-wrap:pretty]">
                {review.excerpt ?? review.text}
              </blockquote>
              <figcaption className="copy mt-4">{review.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="flex gap-3">
          <button type="button" className="btn btn-line" onClick={() => move(-1)}>
            {copy.reviewPrev}
          </button>
          <button type="button" className="btn btn-line" onClick={() => move(1)}>
            {copy.reviewNext}
          </button>
        </div>
      </div>
    </AuraScene>
  );
}
