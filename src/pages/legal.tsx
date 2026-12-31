import AvisoLegalPage from "@/components/legal/AvisoLegalPage";
import PoliticaDevolucionesPage from "@/components/legal/PoliticaDevolucionesPage";
import PrivacidadPage from "@/components/legal/PrivacidadPage";
import type { PageKey } from "@/seo/pages";
import Seo from "@/seo/Seo";

export default function LegalRoute({ page }: { page: PageKey }) {
  return (
    <>
      <Seo page={page} />
      {page === "privacy" ? <PrivacidadPage /> : page === "legal" ? <AvisoLegalPage /> : <PoliticaDevolucionesPage />}
    </>
  );
}
