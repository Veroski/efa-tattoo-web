import { Link } from "react-router-dom";
import DragStrip from "@/components/shared/DragStrip";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

/** Hoja de contactos unida por anillas. */
export default function RingStrip() {
  const lang = useLang();
  const copy = HOME[lang];

  return (
    <section className="on-paper overflow-hidden py-[var(--section)]">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="headline max-w-[11ch]">{copy.stripTitle}</h2>
        <Link to={pagePath("gallery", lang)} className="btn self-start md:self-auto">
          {copy.galleryLink}
        </Link>
      </div>

      <DragStrip
        label={copy.stripTitle}
        className="mt-10 gap-[var(--strip-gap)] pb-3 [--strip-gap:clamp(1rem,1.6vw,1.75rem)] md:mt-14"
      >
        {copy.stripAlts.map((alt, i) => (
          <li key={alt} className="relative shrink-0 snap-center">
            <img
              src={`/img/ui/strip-${i + 1}.webp`}
              alt={alt}
              width={820}
              height={1093}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-[clamp(18rem,46svh,24rem)] w-auto max-w-none md:h-[clamp(22rem,62svh,40rem)]"
            />
            {i < copy.stripAlts.length - 1 && (
              <>
                <img src="/img/ui/ring.webp" alt="" draggable={false} className="chrome-ring top-[9%]" />
                <img src="/img/ui/ring.webp" alt="" draggable={false} className="chrome-ring bottom-[14%]" />
              </>
            )}
          </li>
        ))}
      </DragStrip>
    </section>
  );
}
