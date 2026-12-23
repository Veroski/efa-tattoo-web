import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import i18next, { langFromPath } from "./i18n";
import { SERVICES, SERVICE_KEYS } from "./content/services";
import { HOME } from "./content/home";

export { PAGES, PAGE_KEYS, pageCopy, pageEntry, publicPath, publicUrl } from "./seo/pages";
export { SERVICES, SERVICE_KEYS, HOME };

export async function render(url: string): Promise<string> {
  const lang = langFromPath(url);
  await i18next.changeLanguage(lang);
  return renderToString(
    <HelmetProvider>
      <StaticRouter location={url} basename={lang === "en" ? "/en" : undefined}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
}
