import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = resolve(root, "dist");
const PLACEHOLDER = "<!-- PRERENDER_HEAD -->";
// Etiquetas que React pinta dentro del HTML y que Google solo acepta en <head>.
const HEAD_TAGS =
  /<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g;

// pathToFileURL: on Windows a bare absolute path ("C:\...") is rejected by the ESM loader.
const server = await import(pathToFileURL(resolve(distDir, "server/entry-server.mjs")).href);
const { render, PAGE_KEYS, SERVICE_KEYS, SERVICES, HOME, pageEntry, pageCopy, publicPath, publicUrl } = server;
const template = readFileSync(resolve(distDir, "index.html"), "utf-8");
if (!template.includes(PLACEHOLDER)) throw new Error("index.html no tiene PRERENDER_HEAD");

async function buildPage(url, lang, outFile) {
  const html = await render(url);
  const tags = html.match(HEAD_TAGS) ?? [];
  if (tags.filter((tag) => tag.startsWith("<title>")).length !== 1) {
    throw new Error(`${url}: se esperaba un único <title>`);
  }
  const head = tags.map((tag) => tag.replace(/^<([a-z]+)/, "<$1 data-prerender")).join("\n    ");
  const body = html.replace(HEAD_TAGS, "");
  // Funciones en replace: el contenido puede llevar "$" y no debe interpretarse.
  const output = template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace(PLACEHOLDER, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, output, "utf-8");
  console.log(`  ✓ ${url}`);
}

const langsOf = (key) => (pageEntry(key).en ? ["es", "en"] : ["es"]);

for (const key of PAGE_KEYS) {
  for (const lang of langsOf(key)) {
    const path = publicPath(key, lang);
    await buildPage(path, lang, resolve(distDir, `.${path}`, "index.html"));
  }
}
await buildPage("/404", "es", resolve(distDir, "404.html"));

// ── sitemap.xml ──────────────────────────────────────────────────────────────
const sitemapEntry = (key, lang) => {
  const alternates = pageEntry(key).en
    ? [["es", "es"], ["en", "en"], ["x-default", "es"]]
        .map(([code, l]) => `\n    <xhtml:link rel="alternate" hreflang="${code}" href="${publicUrl(key, l)}"/>`)
        .join("")
    : "";
  const images = SERVICE_KEYS.includes(key)
    ? SERVICES[lang][key].images
        .map(({ src }) => `\n    <image:image><image:loc>https://www.efa-tattoo.com${src}</image:loc></image:image>`)
        .join("")
    : "";
  return `  <url>\n    <loc>${publicUrl(key, lang)}</loc>${alternates}${images}\n  </url>`;
};
writeFileSync(
  resolve(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PAGE_KEYS.flatMap((key) => langsOf(key).map((lang) => sitemapEntry(key, lang))).join("\n")}
</urlset>
`,
);

// ── llms.txt: resumen en texto plano para asistentes de IA ───────────────────
const listed = PAGE_KEYS.filter((key) => pageEntry(key).priority > 0.2);
writeFileSync(
  resolve(distDir, "llms.txt"),
  `# EFA Tattoo

> ${HOME.es.intro.join(" ")}

## Páginas

${listed.map((key) => `- [${pageCopy(key, "es").title}](${publicUrl(key, "es")}): ${pageCopy(key, "es").description}`).join("\n")}

## English

${listed.filter((key) => pageEntry(key).en).map((key) => `- [${pageCopy(key, "en").title}](${publicUrl(key, "en")}): ${pageCopy(key, "en").description}`).join("\n")}

## Preguntas frecuentes

${HOME.es.faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}
`,
);

rmSync(resolve(distDir, "server"), { recursive: true, force: true });
console.log("✅ Prerender, sitemap y llms.txt listos");
