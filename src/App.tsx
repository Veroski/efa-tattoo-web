import { Suspense, use, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AuraCanvas from "@/components/aura/AuraCanvas";
import Header from "@/components/layout/Header";
import CookieBanner from "@/components/shared/CookieBanner";
import FooterStrip from "@/components/shared/FooterStrip";
import PageHeader from "@/components/shared/PageHeader";
import { useLang } from "@/i18n";
import { loadPage, readyPage } from "@/pages/registry";
import { PAGE_KEYS, pagePath, type PageKey } from "@/seo/pages";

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

/** La página de entrada ya está cargada antes de hidratar; las demás se esperan sin quitar la actual. */
function PageSlot({ page }: { page: PageKey }) {
  const Page = readyPage(page) ?? use(loadPage(page));
  return <Page page={page} />;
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
      <PageHeader title={t("pages.notFoundTitle")} subtitle={t("pages.notFoundSubtitle")} image="butterfly" />
      <section className="wrap py-20 md:py-28">
        <p className="lede max-w-[36ch]">{t("pages.notFoundText")}</p>
        <Link to="/" className="btn mt-8">
          {t("pages.notFoundLink")}
        </Link>
      </section>
      <FooterStrip />
    </main>
  );
}

export default function App() {
  const lang = useLang();
  return (
    <>
      <ScrollManager />
      <AuraCanvas />
      <CookieBanner />
      <Suspense fallback={<div className="min-h-svh" />}>
        <Routes>
          {PAGE_KEYS.map((key) => (
            <Route key={key} path={pagePath(key, lang)} element={<PageSlot key={key} page={key} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
