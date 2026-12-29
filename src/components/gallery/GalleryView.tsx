import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { categories } from "./galleryData";
import GalleryLightbox from "./GalleryLightbox";

const BATCH_SIZE = 24;
const EAGER_IMAGES = 3;
const GALLERY_IMAGE_WIDTH = 960;
const GALLERY_IMAGE_HEIGHT = 1280;

/* ────────────────────────────────────────────
 * LazyImage — responsive preview for masonry
 * ──────────────────────────────────────────── */
function LazyImage({
  src,
  alt,
  index,
  onClick,
}: {
  src: string;
  alt: string;
  index: number;
  onClick: () => void;
}) {
  const { t } = useTranslation();
  const [error, setError] = useState(false);
  const eager = index < EAGER_IMAGES;

  if (error) return null;

  return (
    <button
      type="button"
      className="group mb-2 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-coal md:mb-3"
      onClick={onClick}
      aria-label={t("gallery.ariaOpen", { title: alt })}
    >
      <img
        src={src}
        alt={alt}
        width={GALLERY_IMAGE_WIDTH}
        height={GALLERY_IMAGE_HEIGHT}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "low"}
        decoding="async"
        onError={() => setError(true)}
        className="mono block h-auto w-full transition-[filter] duration-300 ease-out group-focus-visible:filter-none [@media(hover:hover)]:group-hover:filter-none"
        style={{
          aspectRatio: `${GALLERY_IMAGE_WIDTH} / ${GALLERY_IMAGE_HEIGHT}`,
        }}
      />
    </button>
  );
}

/* ────────────────────────────────────────────
 * GalleryView — tabs + masonry + lightbox
 * ──────────────────────────────────────────── */
export default function GalleryView() {
  const { t } = useTranslation();
  const galleryCats = t("gallery.categories", { returnObjects: true }) as Record<string, { title: string; description: string }>;

  const [activeId, setActiveId] = useState(categories[0].id);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [fading, setFading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const category = categories.find((c) => c.id === activeId)!;
  const catTitle = galleryCats[activeId]?.title ?? category.title;
  const catDesc = galleryCats[activeId]?.description ?? category.description;
  const visibleImages = category.images.slice(0, visibleCount);
  const hasMore = visibleCount < category.images.length;

  /* ── Infinite scroll via IntersectionObserver ── */
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + BATCH_SIZE, category.images.length),
          );
        }
      },
      { rootMargin: "600px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, category.images.length]);

  /* ── Category switch with fade transition ── */
  const switchCategory = useCallback(
    (id: string) => {
      if (id === activeId) return;
      setFading(true);
      setTimeout(() => {
        setActiveId(id);
        setVisibleCount(BATCH_SIZE);
        setFading(false);
        tabsRef.current?.nextElementSibling?.scrollIntoView({ block: "start", behavior: "instant" });
      }, 200);
    },
    [activeId],
  );

  /* ── Lightbox navigation (auto-expands batch) ── */
  const handleLightboxNav = useCallback(
    (index: number) => {
      setLightboxIndex(index);
      if (index >= visibleCount) {
        setVisibleCount(
          Math.min(index + BATCH_SIZE, category.images.length),
        );
      }
    },
    [visibleCount, category.images.length],
  );

  return (
    <>
      <div ref={tabsRef} className="on-ink sticky top-[var(--header-h)] z-30 scroll-mt-[var(--header-h)]">
        <div className="no-scrollbar flex gap-7 overflow-x-auto px-[var(--gutter)] pb-3 pt-2 md:gap-10">
          {categories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => switchCategory(cat.id)}
                className={`cursor-pointer whitespace-nowrap py-2 text-[clamp(1.25rem,2vw,1.75rem)] font-[600] tracking-[-0.045em]
                  underline-offset-[0.3em] transition-colors duration-200 focus-visible:-outline-offset-2 ${
                    isActive ? "underline decoration-red decoration-2" : "text-white/65 hover:text-white"
                  }`}
              >
                {galleryCats[cat.id]?.title ?? cat.title}
              </button>
            );
          })}
        </div>
      </div>

      <section
        className="on-ink wrap scroll-mt-16 min-h-[50vh] pb-24 pt-6"
        aria-label={t("gallery.ariaGallery", { title: catTitle })}
      >
        <p className="lede mb-8 max-w-[34ch]">{catDesc}</p>
        <div
          className={`columns-2 gap-2 transition-opacity duration-200 md:columns-3 md:gap-3 xl:columns-4 ${
            fading ? "opacity-0" : "opacity-100"
          }`}
        >
          {visibleImages.map((src, i) => (
            <LazyImage
              key={src}
              src={src}
              alt={t("gallery.imageAlt", { title: catTitle, num: i + 1 })}
              index={i}
              onClick={() => setLightboxIndex(i)}
            />
          ))}
        </div>

        {hasMore ? (
          <div ref={sentinelRef} className="py-14 text-center text-white/75">
            {t("gallery.cargando")}
          </div>
        ) : (
          <p className="py-14 text-center text-white/75">
            {category.count} {t("gallery.trabajos")}
          </p>
        )}
      </section>

      {/* ═══════════════════════════════════════════
       *  LIGHTBOX
       * ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <GalleryLightbox
            key="lightbox"
            images={category.images}
            currentIndex={lightboxIndex}
            categoryTitle={catTitle}
            onClose={() => setLightboxIndex(null)}
            onNavigate={handleLightboxNav}
          />
        )}
      </AnimatePresence>
    </>
  );
}
