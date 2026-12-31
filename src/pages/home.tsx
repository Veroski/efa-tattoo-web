import HeroSection from "@/components/home/HeroSection";
import HomeSections from "@/components/home/HomeSections";
import Header from "@/components/layout/Header";
import FooterStrip from "@/components/shared/FooterStrip";
import LocationSection from "@/components/shared/LocationSection";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";
import { homeSchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function HomePage() {
  const lang = useLang();
  return (
    <>
      <Seo page="home" schema={homeSchema(lang, HOME[lang].faqs)} />
      <main>
        <Header />
        <HeroSection />
        <HomeSections />
        <LocationSection copyPrefix="booking" />
        <FooterStrip />
      </main>
    </>
  );
}
