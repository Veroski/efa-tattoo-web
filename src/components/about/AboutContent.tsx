import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Reveal from "@/components/shared/Reveal";

export default function AboutContent() {
  const { t } = useTranslation();
  const [opening, ...story] = t("about.intro", { returnObjects: true }) as string[];
  const features = t("about.features", { returnObjects: true }) as { title: string; body: string }[];

  return (
    <>
      {/* La pared vacía de la foto es el sitio del titular. */}
      <section className="on-fog relative h-[150vw] max-h-[92svh] min-h-[34rem] w-full overflow-hidden md:h-[82vw] md:max-h-[74rem]">
        <img
          src="/img/ui/studio.webp"
          alt={t("about.imgAlt1")}
          width={1650}
          height={2200}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-bottom [animation:hero-focus_1400ms_var(--ease-out)_both]"
        />
        <h1 className="wrap relative pt-[calc(var(--header-h)+1.25rem)] text-[clamp(4rem,10.6vw,14rem)] font-[630] leading-[0.82] tracking-[-0.07em] text-ink">
          {t("about.title")}
        </h1>
      </section>

      <section className="on-paper wrap py-[var(--section)]">
        <p className="headline max-w-[26ch]">{opening}</p>
        <div className="mt-14 grid gap-x-8 gap-y-6 md:mt-20 md:grid-cols-12">
          <div className="grid gap-x-12 gap-y-6 md:col-span-9 md:col-start-4 md:grid-cols-2">
            {story.map((paragraph) => (
              <p key={paragraph} className="copy">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="on-ink">
        <div className="grid lg:grid-cols-2">
          <Reveal kind="wipe" className="lg:min-h-[60rem]">
            <img
              src="/img/Linea%20Fina/linea_fina_47.webp"
              alt={t("about.imgAlt2")}
              loading="lazy"
              decoding="async"
              className="mono aspect-[4/5] h-full w-full object-cover object-[50%_30%] lg:aspect-auto"
            />
          </Reveal>
          <div className="wrap flex flex-col justify-between gap-14 py-16 md:py-20">
            <h2 className="display whitespace-pre-line">{t("about.passionTitle")}</h2>
            <div>
              {features.map((item) => (
                <div key={item.title} className="mb-9">
                  <h3 className="title">{item.title}</h3>
                  <p className="copy mt-2">{item.body}</p>
                </div>
              ))}
              <Link to="/tattoo" className="btn mt-2">
                {t("about.bookingCta")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-paper py-[var(--section)]">
        <div className="wrap grid gap-10 md:grid-cols-12 md:gap-8">
          <h2 className="display whitespace-pre-line md:col-span-12">{t("about.academyTitle")}</h2>
          <div className="space-y-5 md:col-span-5 md:row-start-2 md:self-end">
            <p className="copy">{t("about.academyP1")}</p>
            <p className="copy">{t("about.academyP2")}</p>
            <p className="lede !mt-8">
              {t("about.tagline1")} {t("about.tagline2")}
            </p>
            <Link to="/academy" className="btn !mt-8">
              {t("about.academyCta")}
            </Link>
          </div>
          <div className="grid grid-cols-5 items-end gap-3 md:col-span-7 md:row-start-2">
            <img
              src="/img/ui/practica.webp"
              alt={t("about.practiceAlt")}
              loading="lazy"
              decoding="async"
              className="col-span-3 aspect-[3/4] w-full object-cover"
            />
            <img
              src="/img/ui/items.webp"
              alt={t("about.kitAlt")}
              loading="lazy"
              decoding="async"
              className="col-span-2 aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="on-fog wrap py-[var(--section)]">
        <h2 className="display">{t("about.finalTitle")}</h2>
        <p className="lede mt-8 max-w-[36ch]">{t("about.finalText")}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/tattoo" className="btn">
            {t("about.bookingCta")}
          </Link>
          <Link to="/academy" className="btn btn-line">
            {t("about.academyCta")}
          </Link>
        </div>
      </section>
    </>
  );
}
