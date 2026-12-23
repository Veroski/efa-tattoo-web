import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import App from "@/App";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@/styles/globals.css";
import { langFromPath } from "@/i18n"; // initialise i18n before first render

const lang = langFromPath(window.location.pathname);
document.documentElement.lang = lang;

// El prerender deja el SEO en <head>; React vuelve a crearlo, así que se retira para no duplicarlo.
document.head.querySelectorAll("[data-prerender]").forEach((node) => node.remove());

ReactDOM.createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <BrowserRouter basename={lang === "en" ? "/en" : undefined}>
      <App />
    </BrowserRouter>
  </HelmetProvider>,
);
