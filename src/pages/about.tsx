import AboutContent from "@/components/about/AboutContent";
import Header from "@/components/layout/Header";
import FooterStrip from "@/components/shared/FooterStrip";
import { useLang } from "@/i18n";
import { aboutSchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function AboutPage() {
  return (
    <>
      <Seo page="about" schema={aboutSchema(useLang())} />
      <main>
        <Header />
        <AboutContent />
        <FooterStrip />
      </main>
    </>
  );
}
