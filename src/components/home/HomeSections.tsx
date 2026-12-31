import Chapter from "@/components/home/Chapter";
import Film from "@/components/home/Film";
import Orbit from "@/components/home/Orbit";
import ReviewWall from "@/components/home/ReviewWall";
import Voice from "@/components/home/Voice";
import FaqList from "@/components/shared/FaqList";
import BookingSection from "@/components/tattoo/BookingSection";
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
      <Voice />
      <Chapter
        name={services.fineLine.menu}
        text={copy.serviceText.fineLine}
        cta={copy.serviceLink}
        to={pagePath("fineLine", lang)}
        image={{ src: "/img/aura/fine.webp", alt: copy.serviceAlt.fineLine, width: 1414, height: 2012 }}
        side="right"
      />
      <Chapter
        name={services.microRealism.menu}
        text={copy.serviceText.microRealism}
        cta={copy.serviceLink}
        to={pagePath("microRealism", lang)}
        size="text-[min(15.5vw,8rem)] md:text-[clamp(6rem,10.5vw,13rem)]"
        figure="left-1/2 top-[14svh] w-[106vw] -translate-x-1/2 md:left-[66%] md:top-[1svh] md:w-[min(68vw,118svh)] md:portrait:left-[54%] md:portrait:top-[10svh] md:portrait:w-[96vw]"
        image={{ src: "/img/aura/adam.webp", alt: copy.serviceAlt.microRealism, width: 1750, height: 1065 }}
        side="left"
      />
      <Chapter
        name={services.petPortraits.menu}
        text={copy.serviceText.petPortraits}
        cta={copy.serviceLink}
        to={pagePath("petPortraits", lang)}
        figure="left-1/2 top-[-8svh] h-[84svh] w-auto -translate-x-1/2 md:left-[23%] md:top-[-8svh] md:h-[110svh] md:portrait:left-[40%] md:portrait:top-[-10svh] md:portrait:h-[86svh]"
        image={{ src: "/img/aura/golden.webp", alt: copy.serviceAlt.petPortraits, width: 1542, height: 1923 }}
        side="right"
      />
      <Orbit />
      <Film />
      <ReviewWall />
      <BookingSection landing />
      <FaqList title={copy.faqTitle} items={copy.faqs} />
    </>
  );
}
