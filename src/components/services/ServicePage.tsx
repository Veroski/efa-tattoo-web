import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import DragStrip from "@/components/shared/DragStrip";
import FaqList from "@/components/shared/FaqList";
import FoldList from "@/components/shared/FoldList";
import FooterStrip from "@/components/shared/FooterStrip";
import LocationSection from "@/components/shared/LocationSection";
import PageHeader from "@/components/shared/PageHeader";
import { HOME } from "@/content/home";
import { SERVICES, SERVICE_KEYS, type ServiceKey } from "@/content/services";
import { useLang } from "@/i18n";
import { lightCopy } from "@/lib/images";
import { pagePath } from "@/seo/pages";

const COVERS = {
  fineLine: { image: "fine" },
  microRealism: { image: "adam" },
  petPortraits: { image: "golden" },
} as const;

export default function ServicePage({ service }: { service: ServiceKey }) {
  const lang = useLang();
  const copy = SERVICES[lang][service];
  const home = HOME[lang];
  const others = SERVICE_KEYS.filter((key) => key !== service);

  return (
    <>
      <Header />
      <PageHeader title={copy.title} subtitle={home.serviceText[service]} {...COVERS[service]} alt={home.serviceAlt[service]}>
        <Link to={`${pagePath("booking", lang)}#reserva`} className="btn">
          {home.bookCta}
        </Link>
        <Link to={pagePath("gallery", lang)} className="btn btn-line">
          {home.galleryLink}
        </Link>
      </PageHeader>

      <section className="overflow-hidden py-[var(--section)]">
        <h2 className="headline wrap">{copy.galleryTitle}</h2>
        <DragStrip label={copy.galleryTitle} className="mt-10 gap-3 md:mt-14 md:gap-5">
          {copy.images.map((photo) => (
            <li key={photo.src} className="shrink-0 snap-center">
              <picture className="contents">
                <source type="image/avif" srcSet={lightCopy(photo.src, 1080)} />
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={960}
                  height={1280}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                  draggable={false}
                  className="mono lit aspect-[3/4] h-[clamp(18rem,46svh,24rem)] w-auto max-w-none object-cover md:h-[clamp(22rem,58svh,36rem)]"
                />
              </picture>
            </li>
          ))}
        </DragStrip>
      </section>

      <section className="veil py-[var(--section)]">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <p className="lede max-w-[42ch] lg:col-span-4">{copy.summary}</p>
          <div className="lg:col-span-7 lg:col-start-6">
            <FoldList
              heading="h2"
              items={copy.sections.map(({ title, body }) => ({
                title,
                body: body.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
              }))}
            />
          </div>
        </div>
      </section>

      <nav aria-label={home.servicesTitle} className="wrap flex flex-col items-center gap-2 py-16 md:flex-row md:justify-center md:gap-24 md:py-28">
        {others.map((key) => (
          <Link
            key={key}
            to={pagePath(key, lang)}
            className="script p-4 text-[clamp(3.25rem,7vw,7rem)] opacity-70 transition-opacity duration-300 ease-out focus-visible:opacity-100 [@media(hover:hover)]:hover:opacity-100"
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
