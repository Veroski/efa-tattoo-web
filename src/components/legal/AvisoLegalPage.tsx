import { useTranslation } from "react-i18next";
import LegalDocument from "@/components/legal/LegalDocument";

export default function AvisoLegalPage() {
  const { t } = useTranslation();
  return (
    <LegalDocument
      title={t("pages.avisoTitle")}
      subtitle={t("pages.avisoSubtitle")}
      updated={t("pages.lastUpdate")}
      sections={t("legal.sections", { returnObjects: true }) as { title: string; content: string }[]}
    />
  );
}
