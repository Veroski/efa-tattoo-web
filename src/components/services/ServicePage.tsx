import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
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
      <Header />

      <section className="px-[4vw] pb-16 pt-28 md:pb-24 md:pt-36" style={{ backgroundColor: "#141210" }}>
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          <div>
            <p className="text-base text-[#c9b99a]">{copy.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-light leading-[1.1] tracking-[0.02em] text-white md:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-white/80">{copy.summary}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link
                to={`${pagePath("booking", lang)}#reserva`}
                className="inline-flex items-center justify-center border border-[#c9b99a] bg-[#c9b99a] px-8 py-4 text-base text-[#141210] transition-colors hover:bg-transparent hover:text-[#c9b99a]"
              >
                {home.bookCta}
              </Link>
              <Link
                to={pagePath("gallery", lang)}
                className="border-b border-white/40 pb-1 text-base text-white/85 transition-colors hover:border-white hover:text-white"
              >
                {home.galleryLink}
              </Link>
            </div>
          </div>
          <img
            src={cover.src}
            alt={cover.alt}
            width={960}
            height={1280}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>

      <section className="px-[4vw] py-16 md:py-24" style={{ backgroundColor: "#1a1714" }}>
        <div className="mx-auto max-w-[1300px] space-y-14 md:space-y-20">
          {copy.sections.map((section) => (
            <div key={section.title} className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <h2 className="text-2xl font-light leading-snug text-white md:text-3xl">{section.title}</h2>
              <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-white/75 md:text-lg">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[4vw] py-16 md:py-24" style={{ backgroundColor: "#141210" }}>
        <div className="mx-auto max-w-[1300px]">
          <h2 className="text-2xl font-light text-white md:text-4xl">{copy.galleryTitle}</h2>
          <div className="mt-8 columns-2 gap-3 md:columns-4">
            {photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={960}
                height={1280}
                loading="lazy"
                decoding="async"
                className="mb-3 block h-auto w-full break-inside-avoid"
              />
            ))}
          </div>
          <nav aria-label={home.servicesTitle} className="mt-12 flex flex-col gap-4 md:flex-row md:gap-10">
            {others.map((key) => (
              <Link
                key={key}
                to={pagePath(key, lang)}
                className="self-start border-b border-[#c9b99a]/60 pb-1 text-base text-[#c9b99a] transition-colors hover:border-white hover:text-white"
              >
                {SERVICES[lang][key].name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <FaqList title={home.faqTitle} items={copy.faqs} />
      <LocationSection copyPrefix="booking" />
      <FooterStrip />
    </>
  );
}
