import { useTranslation } from "react-i18next";
import LegalDocument from "@/components/legal/LegalDocument";

export default function PrivacidadPage() {
  const { t } = useTranslation();
  return (
    <LegalDocument
      title={t("pages.privacidadTitle")}
      subtitle={t("pages.privacidadSubtitle")}
      updated={t("pages.lastUpdate")}
      sections={t("privacy.sections", { returnObjects: true }) as { title: string; content: string }[]}
    />
  );
}
