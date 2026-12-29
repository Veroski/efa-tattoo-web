import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import DragStrip from "@/components/shared/DragStrip";
import FaqList from "@/components/shared/FaqList";
import FooterStrip from "@/components/shared/FooterStrip";
import LocationSection from "@/components/shared/LocationSection";
import { HOME } from "@/content/home";
import { SERVICES, SERVICE_KEYS, type ServiceKey } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

export default function ServicePage({ service }: { service: ServiceKey }) {
  const lang = useLang();
  const copy = SERVICES[lang][service];
  const home = HOME[lang];
  const [cover, ...photos] = copy.images;
  const others = SERVICE_KEYS.filter((key) => key !== service);

  return (
    <>
      <Header tone="solid" />

      <section className="on-ink relative lg:min-h-[min(100svh,64rem)]">
        <div className="wrap flex flex-col justify-between gap-10 pb-10 pt-[calc(var(--header-h)+2rem)] lg:min-h-[inherit] lg:w-[60vw] lg:pt-[calc(var(--header-h)+3rem)]">
          <h1 className="text-[clamp(2.9rem,6.6vw,7.75rem)] font-[620] leading-[0.88] tracking-[-0.065em] [text-wrap:balance]">
            {copy.title}
          </h1>
          <div>
            <p className="lede max-w-[42ch]">{copy.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`${pagePath("booking", lang)}#reserva`} className="btn">
                {home.bookCta}
              </Link>
              <Link to={pagePath("gallery", lang)} className="btn btn-line">
                {home.galleryLink}
              </Link>
            </div>
          </div>
        </div>
        <img
          src={cover.src}
          alt={cover.alt}
          width={960}
          height={1280}
          fetchPriority="high"
          className="mono aspect-[4/5] w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[40vw]"
        />
      </section>

      <section className="on-paper wrap py-[var(--section)]">
        {copy.sections.map((section) => (
          <div key={section.title} className="mt-16 grid gap-5 first:mt-0 md:mt-24 md:grid-cols-12 md:gap-8">
            <h2 className="title md:col-span-5">{section.title}</h2>
            <div className="space-y-4 md:col-span-7">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="copy">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="on-paper overflow-hidden pb-[var(--section)]">
        <h2 className="headline wrap">{copy.galleryTitle}</h2>
        <DragStrip label={copy.galleryTitle} className="mt-10 gap-3 md:mt-14">
          {photos.map((photo) => (
            <li key={photo.src} className="shrink-0 snap-center">
              <img
                src={photo.src}
                alt={photo.alt}
                width={960}
                height={1280}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="mono aspect-[3/4] h-[clamp(18rem,46svh,24rem)] max-w-none object-cover md:h-[clamp(22rem,62svh,40rem)]"
              />
            </li>
          ))}
        </DragStrip>
      </section>

      <nav aria-label={home.servicesTitle} className="on-ink wrap py-16 md:py-24">
        {others.map((key) => (
          <Link
            key={key}
            to={pagePath(key, lang)}
            className="display block w-fit py-1 decoration-[0.045em] underline-offset-[0.1em] hover:underline"
          >
            {SERVICES[lang][key].menu}
          </Link>
        ))}
      </nav>

      <FaqList title={home.faqTitle} items={copy.faqs} />
      <LocationSection copyPrefix="booking" />
      <FooterStrip />
    </>
  );
}
