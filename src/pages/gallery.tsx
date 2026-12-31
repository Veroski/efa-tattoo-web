import { useTranslation } from "react-i18next";
import GalleryView from "@/components/gallery/GalleryView";
import Header from "@/components/layout/Header";
import FooterStrip from "@/components/shared/FooterStrip";
import PageHeader from "@/components/shared/PageHeader";
import { useLang } from "@/i18n";
import { gallerySchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function GalleryPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo page="gallery" schema={gallerySchema(useLang())} />
      <main>
        <Header />
        <PageHeader title={t("pages.galleryTitle")} subtitle={t("pages.gallerySubtitle")} image="butterfly" />
        <GalleryView />
        <FooterStrip />
      </main>
    </>
  );
}
