import { useTranslation } from "react-i18next";
import Header from "@/components/layout/Header";
import FooterStrip from "@/components/shared/FooterStrip";
import LocationSection from "@/components/shared/LocationSection";
import PageHeader from "@/components/shared/PageHeader";
import BookingSection from "@/components/tattoo/BookingSection";
import { useLang } from "@/i18n";
import { breadcrumbSchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function BookingPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo page="booking" schema={breadcrumbSchema("booking", t("pages.tattooTitle"), useLang())} />
      <main>
        <Header />
        <PageHeader title={t("pages.tattooTitle")} subtitle={t("pages.tattooSubtitle")} image="dragon" />
        <BookingSection />
        <LocationSection copyPrefix="booking" />
        <FooterStrip />
      </main>
    </>
  );
}
