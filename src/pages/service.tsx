import ServicePage from "@/components/services/ServicePage";
import { SERVICES, type ServiceKey } from "@/content/services";
import { useLang } from "@/i18n";
import type { PageKey } from "@/seo/pages";
import { serviceSchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function ServiceRoute({ page }: { page: PageKey }) {
  const lang = useLang();
  const service = page as ServiceKey;
  const { name, faqs, images } = SERVICES[lang][service];
  return (
    <>
      <Seo page={service} schema={serviceSchema(service, name, lang, faqs, images)} />
      <main>
        <ServicePage service={service} />
      </main>
    </>
  );
}
