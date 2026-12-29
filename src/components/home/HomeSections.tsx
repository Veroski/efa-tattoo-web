import Chapter from "@/components/home/Chapter";
import Orbit from "@/components/home/Orbit";
import ReviewWall from "@/components/home/ReviewWall";
import FaqList from "@/components/shared/FaqList";
import { HOME } from "@/content/home";
import { SERVICES } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

export default function HomeSections() {
  const lang = useLang();
  const copy = HOME[lang];
  const services = SERVICES[lang];

  return (
    <>
      <Chapter
        name={services.fineLine.menu}
        text={copy.serviceText.fineLine}
        cta={copy.serviceLink}
        to={pagePath("fineLine", lang)}
        image={{ src: "/img/aura/fine.webp", alt: copy.serviceAlt.fineLine, width: 883, height: 1258 }}
        side="right"
      />
      <Chapter
        name={services.microRealism.menu}
        text={copy.serviceText.microRealism}
        cta={copy.serviceLink}
        to={pagePath("microRealism", lang)}
        figure="left-1/2 top-[6svh] h-[78svh] w-auto -translate-x-1/2 md:left-[76%] md:top-[-2svh] md:h-[104svh]"
        image={{ src: "/img/aura/venus.webp", alt: copy.serviceAlt.microRealism, width: 627, height: 1464 }}
        side="left"
      />
      <Chapter
        name={services.petPortraits.menu}
        text={copy.serviceText.petPortraits}
        cta={copy.serviceLink}
        to={pagePath("petPortraits", lang)}
        image={{ src: "/img/aura/dog.webp", alt: copy.serviceAlt.petPortraits, width: 786, height: 1464 }}
        side="right"
      />
      <Orbit />
      <Chapter
        name="Enric"
        text={copy.intro}
        cta={copy.aboutLink}
        to={pagePath("about", lang)}
        image={{ src: "/img/aura/enric.webp", alt: copy.enricAlt, width: 993, height: 1364 }}
        side="left"
      />
      <Chapter
        name="Academy"
        text={copy.academyText}
        cta={copy.academyLink}
        to={pagePath("academy", lang)}
        image={{ src: "/img/aura/mentor.webp", alt: copy.academyAlt, width: 1200, height: 1800 }}
        side="right"
      />
      <ReviewWall />
      <FaqList title={copy.faqTitle} items={copy.faqs} />
    </>
  );
}
