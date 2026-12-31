import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import { langFromPath, setLanguage } from "./i18n";
import { categories } from "./components/gallery/galleryData";
import { SERVICES, SERVICE_KEYS } from "./content/services";
import { HOME } from "./content/home";
import { loadAllPages } from "./pages/registry";

export { PAGES, PAGE_KEYS, pageCopy, pageEntry, publicPath, publicUrl } from "./seo/pages";
export { pageModule } from "./pages/registry";
export { SERVICES, SERVICE_KEYS, HOME };

export const GALLERY_IMAGES = categories.flatMap(({ images }) => images);

export async function render(url: string): Promise<string> {
  const lang = langFromPath(url);
  await Promise.all([setLanguage(lang), loadAllPages()]);
  return renderToString(
    <HelmetProvider>
      <StaticRouter location={url} basename={lang === "en" ? "/en" : undefined}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
}
