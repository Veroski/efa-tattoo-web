import { Link } from "react-router-dom";
import ReviewWall from "@/components/home/ReviewWall";
import RingStrip from "@/components/home/RingStrip";
import ServiceStage from "@/components/home/ServiceStage";
import FaqList from "@/components/shared/FaqList";
import Reveal from "@/components/shared/Reveal";
import SteelPlate from "@/components/shared/SteelPlate";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

export default function HomeSections() {
  const lang = useLang();
  const copy = HOME[lang];

  return (
    <>
      <section className="on-paper overflow-hidden pb-[var(--section)] pt-6 md:pt-[var(--section)]">
        <div className="wrap relative grid gap-y-10 md:grid-cols-12 md:gap-x-8">
          <Reveal kind="wipe" className="-mx-[var(--gutter)] md:col-span-5 md:row-span-2 md:-ml-[var(--gutter)] md:mr-0">
            <img
              src="/img/ui/enric.webp"
              alt={copy.enricAlt}
              width={1300}
              height={1950}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[50%_12%] md:aspect-[5/7]"
            />
          </Reveal>
          <Reveal className="md:col-span-7">
            <h2 className="display md:text-right">{copy.introTitle}</h2>
          </Reveal>
          <div className="space-y-5 self-end md:col-span-5 md:col-start-8">
            {copy.intro.map((paragraph) => (
              <p key={paragraph} className="copy">
                {paragraph}
              </p>
            ))}
            <Link to={pagePath("about", lang)} className="btn btn-line !mt-8">
              {copy.aboutLink}
            </Link>
          </div>
        </div>
      </section>

      <ServiceStage />
      <RingStrip />

      <SteelPlate>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 className="headline lg:col-span-6">{copy.academyTitle}</h2>
          <p className="lede lg:col-span-4">{copy.academyText}</p>
          <Link to={pagePath("academy", lang)} className="btn justify-self-start lg:col-span-2 lg:justify-self-end">
            {copy.academyLink}
          </Link>
        </div>
      </SteelPlate>

      <ReviewWall />
      <FaqList title={copy.faqTitle} items={copy.faqs} />
    </>
  );
}
