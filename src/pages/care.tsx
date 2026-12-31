import TattooCarePage from "@/components/tattoo/TattooCarePage";
import { careSchema } from "@/seo/schemas";
import Seo from "@/seo/Seo";

export default function CareRoute() {
  return (
    <>
      <Seo page="care" schema={careSchema()} />
      <TattooCarePage />
    </>
  );
}
