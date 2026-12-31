import AcademyPage from "@/components/academy/AcademyPage";
import { useLang } from "@/i18n";
import { breadcrumbSchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function AcademyRoute() {
  const lang = useLang();
  return (
    <>
      <Seo page="academy" schema={breadcrumbSchema("academy", lang === "es" ? "Academia" : "Academy", lang)} />
      <main>
        <AcademyPage />
      </main>
    </>
  );
}
