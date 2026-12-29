import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FoldList from "@/components/shared/FoldList";
import PageHeader from "@/components/shared/PageHeader";
import Reveal from "@/components/shared/Reveal";

export default function AboutContent() {
  const { t } = useTranslation();
  const [opening, ...story] = t("about.intro", { returnObjects: true }) as string[];
  const features = t("about.features", { returnObjects: true }) as { title: string; body: string }[];

  return (
    <>
      <PageHeader title={t("about.title")} subtitle={t("about.eyebrow")} image="enric" alt={t("about.imgAlt1")} />

      <section className="veil py-[var(--section)]">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="headline max-w-[26ch] [text-wrap:pretty]">{opening}</p>
          </Reveal>
          <div className="lg:col-span-5 lg:self-end">
            <FoldList
              heading="h2"
              items={[
                {
                  title: t("about.storyMore"),
                  body: story.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-12 py-[var(--section)] lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <img
            src="/img/Linea%20Fina/linea_fina_47.webp"
            alt={t("about.imgAlt2")}
            loading="lazy"
            decoding="async"
            className="mono melt aspect-[4/5] w-full object-cover object-[50%_30%]"
          />
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="display whitespace-pre-line">{t("about.passionTitle")}</h2>
          <div className="mt-10">
            <FoldList items={features} />
          </div>
          <Link to="/tattoo" className="btn mt-10">
            {t("about.bookingCta")}
          </Link>
        </div>
      </section>

      <section className="wrap grid items-center gap-12 py-[var(--section)] lg:grid-cols-12 lg:gap-8">
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
          <img
            src="/img/ui/practica.webp"
            alt={t("about.practiceAlt")}
            loading="lazy"
            decoding="async"
            className="mono melt aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5">
          <h2 className="display whitespace-pre-line">{t("about.academyTitle")}</h2>
          <p className="lede mt-6">
            {t("about.tagline1")} {t("about.tagline2")}
          </p>
          <p className="copy mt-6">{t("about.academyP2")}</p>
          <Link to="/academy" className="btn btn-line mt-9">
            {t("about.academyCta")}
          </Link>
        </div>
      </section>

      <section className="wrap flex flex-col items-center py-[var(--section)] text-center">
        <h2 className="display">{t("about.finalTitle")}</h2>
        <p className="lede mt-5 max-w-[36ch]">{t("about.finalText")}</p>
        <Link to="/tattoo" className="btn mt-9">
          {t("about.bookingCta")}
        </Link>
      </section>
    </>
  );
}
