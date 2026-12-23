import { type ReactNode, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AboutContent from "@/components/about/AboutContent";
import AcademyPage from "@/components/academy/AcademyPage";
import GalleryView from "@/components/gallery/GalleryView";
import HeroSection from "@/components/home/HeroSection";
import HomeSections from "@/components/home/HomeSections";
import Header from "@/components/layout/Header";
import AvisoLegalPage from "@/components/legal/AvisoLegalPage";
import PoliticaDevolucionesPage from "@/components/legal/PoliticaDevolucionesPage";
import PrivacidadPage from "@/components/legal/PrivacidadPage";
import ServicePage from "@/components/services/ServicePage";
import CookieBanner from "@/components/shared/CookieBanner";
import FooterStrip from "@/components/shared/FooterStrip";
import LocationSection from "@/components/shared/LocationSection";
import PageHeader from "@/components/shared/PageHeader";
import BookingSection from "@/components/tattoo/BookingSection";
import TattooCarePage from "@/components/tattoo/TattooCarePage";
import { HOME } from "@/content/home";
import { SERVICES, type ServiceKey } from "@/content/services";
import { useLang } from "@/i18n";
import {
  OG_IMAGE,
  PAGE_KEYS,
  pageCopy,
  pageEntry,
  pagePath,
  publicUrl,
  type Lang,
  type PageKey,
} from "@/seo/pages";
import {
  aboutSchema,
  breadcrumbSchema,
  careSchema,
  gallerySchema,
  homeSchema,
  serviceSchema,
} from "@/seo/schemas";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView();
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function Seo({ page, schema }: { page: PageKey; schema?: object }) {
  const lang = useLang();
  const { title, description } = pageCopy(page, lang);
  const canonical = publicUrl(page, lang);
  const translated = Boolean(pageEntry(page).en);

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
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="EFA Tattoo Barcelona" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
}

function Page({ page, schema, children }: { page: PageKey; schema?: object; children: ReactNode }) {
  return (
    <>
      <Seo page={page} schema={schema} />
      <main>{children}</main>
    </>
  );
}

// Para páginas que ya tienen su propio <main> (legales, cuidados)
function PageShell({ page, schema, children }: { page: PageKey; schema?: object; children: ReactNode }) {
  return (
    <>
      <Seo page={page} schema={schema} />
      {children}
    </>
  );
}

function HomePage() {
  const lang = useLang();
  return (
    <Page page="home" schema={homeSchema(lang, HOME[lang].faqs)}>
      <Header />
      <HeroSection />
      <HomeSections />
      <LocationSection copyPrefix="booking" />
      <FooterStrip />
    </Page>
  );
}

function ServiceRoute({ service }: { service: ServiceKey }) {
  const lang = useLang();
  const { name, faqs, images } = SERVICES[lang][service];
  return (
    <Page page={service} schema={serviceSchema(service, name, lang, faqs, images)}>
      <ServicePage service={service} />
    </Page>
  );
}

function AboutPage() {
  return (
    <Page page="about" schema={aboutSchema(useLang())}>
      <Header />
      <AboutContent />
      <FooterStrip />
    </Page>
  );
}

function GalleryPage() {
  const { t } = useTranslation();
  return (
    <Page page="gallery" schema={gallerySchema(useLang())}>
      <Header />
      <PageHeader title={t("pages.galleryTitle")} subtitle={t("pages.gallerySubtitle")} size="half" bg="#141210" />
      <GalleryView />
      <FooterStrip />
    </Page>
  );
}

function TattooPage() {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <Page page="booking" schema={breadcrumbSchema("booking", t("pages.tattooTitle"), lang)}>
      <Header />
      <PageHeader title={t("pages.tattooTitle")} subtitle={t("pages.tattooSubtitle")} size="half" bg="#1e1c1a" />
      <BookingSection />
      <LocationSection copyPrefix="booking" />
      <FooterStrip />
    </Page>
  );
}

function AcademyPageWrapper() {
  const lang = useLang();
  return (
    <Page page="academy" schema={breadcrumbSchema("academy", lang === "es" ? "Academia" : "Academy", lang)}>
      <AcademyPage />
    </Page>
  );
}

function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Helmet>
        <title>{`${t("pages.notFoundTitle")} | EFA Tattoo`}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <Header />
      <PageHeader title={t("pages.notFoundTitle")} subtitle={t("pages.notFoundSubtitle")} size="half" bg="#1e1c1a" />
      <section className="px-[4vw] py-16 max-w-[1445px] mx-auto">
        <p className="text-white/70 text-base tracking-wide">
          {t("pages.notFoundText")}
        </p>
        <Link
          to="/"
          className="mt-8 inline-block text-white/80 text-base border-b border-white/20 pb-2 hover:text-white hover:border-white/60 transition-colors"
        >
          {t("pages.notFoundLink")}
        </Link>
      </section>
      <FooterStrip />
    </main>
  );
}

const PAGE_ELEMENTS: Record<PageKey, ReactNode> = {
  home: <HomePage />,
  fineLine: <ServiceRoute service="fineLine" />,
  microRealism: <ServiceRoute service="microRealism" />,
  petPortraits: <ServiceRoute service="petPortraits" />,
  gallery: <GalleryPage />,
  booking: <TattooPage />,
  academy: <AcademyPageWrapper />,
  about: <AboutPage />,
  care: (
    <PageShell page="care" schema={careSchema()}>
      <TattooCarePage />
    </PageShell>
  ),
  privacy: (
    <PageShell page="privacy">
      <PrivacidadPage />
    </PageShell>
  ),
  legal: (
    <PageShell page="legal">
      <AvisoLegalPage />
    </PageShell>
  ),
  refunds: (
    <PageShell page="refunds">
      <PoliticaDevolucionesPage />
    </PageShell>
  ),
};

export default function App() {
  const lang: Lang = useLang();
  return (
    <>
      <ScrollManager />
      <CookieBanner />
      <Routes>
        {PAGE_KEYS.map((key) => (
          <Route key={key} path={pagePath(key, lang)} element={PAGE_ELEMENTS[key]} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
