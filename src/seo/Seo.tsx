import { Helmet } from "react-helmet-async";
import { useLang } from "@/i18n";
import { ogImage, pageCopy, pageEntry, publicUrl, type PageKey } from "@/seo/pages";

export default function Seo({ page, schema }: { page: PageKey; schema?: object }) {
  const lang = useLang();
  const { title, description } = pageCopy(page, lang);
  const canonical = publicUrl(page, lang);
  const translated = Boolean(pageEntry(page).en);
  const image = ogImage(page, lang);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {translated && <link rel="alternate" hrefLang="es" href={publicUrl(page, "es")} />}
      {translated && <link rel="alternate" hrefLang="en" href={publicUrl(page, "en")} />}
      {translated && <link rel="alternate" hrefLang="x-default" href={publicUrl(page, "es")} />}
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta property="og:locale" content={lang === "en" ? "en_GB" : "es_ES"} />
      <meta property="og:site_name" content="EFA Tattoo" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
}
