import { useTranslation } from "react-i18next";
import LegalDocument from "@/components/legal/LegalDocument";

export default function PoliticaDevolucionesPage() {
  const { t } = useTranslation();
  return (
    <LegalDocument
      title={t("pages.devolucionesTitle")}
      subtitle={t("pages.devolucionesSubtitle")}
      updated={t("pages.lastUpdateDevoluciones")}
      sections={t("refundPolicy.sections", { returnObjects: true }) as { title: string; content: string }[]}
    />
  );
}
