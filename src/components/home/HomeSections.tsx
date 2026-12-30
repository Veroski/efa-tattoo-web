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
        size="text-[min(15.5vw,8rem)] md:text-[clamp(7rem,13.5vw,16rem)]"
        figure="left-1/2 top-[1svh] h-[69svh] w-auto -translate-x-1/2 md:left-[80%] md:top-[-2svh] md:h-[104svh] md:portrait:left-[74%] md:portrait:top-[-5svh] md:portrait:h-[80svh]"
        image={{ src: "/img/aura/eagle.webp", alt: copy.serviceAlt.microRealism, width: 1041, height: 2220 }}
        side="left"
      />
      <Chapter
        name={services.petPortraits.menu}
        text={copy.serviceText.petPortraits}
        cta={copy.serviceLink}
        to={pagePath("petPortraits", lang)}
        figure="left-1/2 top-[-8svh] h-[69svh] w-auto -translate-x-1/2 md:left-[24%] md:top-[-4svh] md:h-[104svh] md:portrait:left-[36%] md:portrait:top-[-12svh] md:portrait:h-[80svh]"
        image={{ src: "/img/aura/husky.webp", alt: copy.serviceAlt.petPortraits, width: 1112, height: 2004 }}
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
