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
        image={{ src: "/img/aura/fine.webp", alt: copy.serviceAlt.fineLine, width: 883, height: 1258 }}
        side="right"
      />
      <Chapter
        name={services.microRealism.menu}
        text={copy.serviceText.microRealism}
        cta={copy.serviceLink}
        to={pagePath("microRealism", lang)}
        size="text-[min(15.5vw,8rem)] md:text-[clamp(7rem,13.5vw,16rem)]"
        figure="left-1/2 top-[5svh] h-[69svh] w-auto -translate-x-1/2 md:left-[80%] md:top-[-2svh] md:h-[104svh]"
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
      <Film />
      <ReviewWall />
      <BookingSection landing />
      <FaqList title={copy.faqTitle} items={copy.faqs} />
    </>
  );
}
