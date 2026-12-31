import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = resolve(root, "dist");
const PLACEHOLDER = "<!-- PRERENDER_HEAD -->";
// Etiquetas que React pinta al principio del HTML y que Google solo acepta en <head>. Al hidratar, React las
// reconoce ahí. El JSON-LD se queda en su sitio: en el <body> también es válido.
const HEAD_TAGS =
  /<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>/g;

// pathToFileURL: on Windows a bare absolute path ("C:\...") is rejected by the ESM loader.
const server = await import(pathToFileURL(resolve(distDir, "server/entry-server.mjs")).href);
const { render, PAGE_KEYS, SERVICE_KEYS, SERVICES, HOME, GALLERY_IMAGES, pageModule, pageEntry, pageCopy, publicPath, publicUrl } = server;
const manifest = JSON.parse(readFileSync(resolve(distDir, ".vite/manifest.json"), "utf-8"));

// Los estilos van dentro del HTML: el móvil pinta con la primera respuesta, sin esperar otro archivo.
// El código cede el paso a la foto de cabecera, porque la página ya se lee sin él.
const template = readFileSync(resolve(distDir, "index.html"), "utf-8")
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
    (_, href) => `<style>${readFileSync(resolve(distDir, `.${href}`), "utf-8")}</style>`,
  )
  .replace('<script type="module"', '<script type="module" fetchpriority="low"');
if (!template.includes(PLACEHOLDER)) throw new Error("index.html no tiene PRERENDER_HEAD");

/** Archivos de una página y de su idioma, para pedirlos a la vez que el principal y no en cadena. */
function chunksOf(...modules) {
  const files = new Set();
  const visit = (id) => {
    const chunk = manifest[id];
    if (!chunk || chunk.isEntry || files.has(chunk.file)) return;
    files.add(chunk.file);
    chunk.imports?.forEach(visit);
  };
  modules.forEach(visit);
  return [...files].map((file) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}">`);
}

async function buildPage(url, lang, outFile, key) {
  const html = await render(url);
  const tags = html.match(HEAD_TAGS) ?? [];
  if (tags.filter((tag) => tag.startsWith("<title>")).length !== 1) {
    throw new Error(`${url}: se esperaba un único <title>`);
  }
  const chunks = chunksOf(`src/i18n/${lang}.ts`, ...(key ? [pageModule(key)] : []));
  const head = [...tags, ...chunks].join("\n    ");
  const body = html.replace(HEAD_TAGS, "");
  // Funciones en replace: el contenido puede llevar "$" y no debe interpretarse.
  const output = template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace(PLACEHOLDER, () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${key ?? "404"}-${lang}">${body}</div>`);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, output, "utf-8");
  console.log(`  ✓ ${url}`);
}

const langsOf = (key) => (pageEntry(key).en ? ["es", "en"] : ["es"]);

for (const key of PAGE_KEYS) {
  for (const lang of langsOf(key)) {
    const path = publicPath(key, lang);
    await buildPage(path, lang, resolve(distDir, `.${path}`, "index.html"), key);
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
  const photos = SERVICE_KEYS.includes(key)
    ? SERVICES[lang][key].images.map(({ src }) => src)
    : key === "gallery"
      ? GALLERY_IMAGES
      : [];
  const images = photos
    .map((src) => `\n    <image:image><image:loc>https://www.efa-tattoo.com${src}</image:loc></image:image>`)
    .join("");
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

> ${HOME.es.intro}

## Páginas

${listed.map((key) => `- [${pageCopy(key, "es").title}](${publicUrl(key, "es")}): ${pageCopy(key, "es").description}`).join("\n")}

## English

${listed.filter((key) => pageEntry(key).en).map((key) => `- [${pageCopy(key, "en").title}](${publicUrl(key, "en")}): ${pageCopy(key, "en").description}`).join("\n")}

## Preguntas frecuentes

${HOME.es.faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}
`,
);

for (const dir of ["server", ".vite"]) rmSync(resolve(distDir, dir), { recursive: true, force: true });
console.log("✅ Prerender, sitemap y llms.txt listos");
