import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import App from "@/App";
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource/ballet/400.css";
import "@/styles/globals.css";
import { langFromPath, setLanguage } from "@/i18n";
import { loadAllPages, loadPage } from "@/pages/registry";
import { pageFromPath } from "@/seo/pages";

const { pathname } = window.location;
const lang = langFromPath(pathname);
const page = pageFromPath(pathname);

document.documentElement.lang = lang;

async function start() {
  // Primero los textos y la página de entrada: así React continúa sobre el HTML ya pintado, sin parpadeos.
  await Promise.all([setLanguage(lang), page && loadPage(page)]);

  const root = document.getElementById("root")!;
  const app = (
    <HelmetProvider>
      <BrowserRouter basename={lang === "en" ? "/en" : undefined}>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  );
  // Solo se continúa sobre el HTML de esta misma página; en desarrollo, o si el servidor da otro, se pinta de cero.
  if (root.dataset.page === `${page ?? "404"}-${lang}`) hydrateRoot(root, app);
  else createRoot(root).render(app);

  // El resto de páginas se bajan cuando el móvil está libre, para que navegar sea inmediato.
  const connection = (navigator as { connection?: { saveData?: boolean } }).connection;
  if (!connection?.saveData) {
    window.addEventListener("load", () => window.setTimeout(() => void loadAllPages().catch(() => {}), 4000));
  }
}

void start();
