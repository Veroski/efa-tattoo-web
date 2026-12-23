import { Link } from "react-router-dom";
import FaqList from "@/components/shared/FaqList";
import { HOME } from "@/content/home";
import { SERVICES, SERVICE_KEYS } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

const linkClass =
  "inline-block border-b border-[#c9b99a]/60 pb-1 text-base text-[#c9b99a] transition-colors hover:border-white hover:text-white";

export default function HomeSections() {
  const lang = useLang();
  const copy = HOME[lang];

  return (
    <>
      <section className="px-[4vw] py-20 md:py-28" style={{ backgroundColor: "#141210" }}>
        <div className="mx-auto grid max-w-[1300px] gap-10 md:grid-cols-2 md:gap-20">
          <h2 className="text-3xl font-light leading-tight tracking-[0.04em] text-white md:text-5xl">
            {copy.introTitle}
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-white/75 md:text-lg">
            {copy.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link to={pagePath("about", lang)} className={linkClass}>
              {copy.aboutLink}
            </Link>
          </div>
        </div>
      </section>

      <section className="px-[4vw] py-20 md:py-28" style={{ backgroundColor: "#1a1714" }}>
        <div className="mx-auto max-w-[1300px]">
          <h2 className="text-2xl font-light tracking-[0.06em] text-white md:text-4xl">{copy.servicesTitle}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
            {SERVICE_KEYS.map((key) => {
              const service = SERVICES[lang][key];
              const image = service.images[0];
              return (
                <Link key={key} to={pagePath(key, lang)} className="group block">
                  <div className="overflow-hidden bg-[#141210]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={960}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-5 text-xl font-normal text-white">{service.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/70">{copy.serviceText[key]}</p>
                  <span className="mt-4 inline-block text-base text-[#c9b99a] group-hover:text-white">
                    {copy.serviceLink} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link to={pagePath("gallery", lang)} className={`${linkClass} mt-12`}>
            {copy.galleryLink}
          </Link>
        </div>
      </section>

      <section className="px-[4vw] py-20 md:py-28" style={{ backgroundColor: "#141210" }}>
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 md:grid-cols-2 md:gap-20">
          <img
            src="/img/Seminarios/practica.webp"
            alt={copy.academyTitle}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
          <div>
            <h2 className="text-2xl font-light tracking-[0.04em] text-white md:text-4xl">{copy.academyTitle}</h2>
            <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">{copy.academyText}</p>
            <Link to={pagePath("academy", lang)} className={`${linkClass} mt-6`}>
              {copy.academyLink}
            </Link>
          </div>
        </div>
      </section>

      <FaqList title={copy.faqTitle} items={copy.faqs} />
    </>
  );
}
