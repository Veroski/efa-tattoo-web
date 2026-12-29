import { useEffect, useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

interface GalleryLightboxProps {
  images: string[];
  currentIndex: number;
  categoryTitle: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function GalleryLightbox({
  images,
  currentIndex,
  categoryTitle,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const { t } = useTranslation();
  const [direction, setDirection] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef({ x: 0, t: 0 });

  const goNext = useCallback(() => {
    if (currentIndex < images.length - 1) {
      setDirection(1);
      onNavigate(currentIndex + 1);
    }
  }, [currentIndex, images.length, onNavigate]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      onNavigate(currentIndex - 1);
    }
  }, [currentIndex, onNavigate]);

  /* Keyboard navigation */
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key !== "Tab") return;
      // El foco no sale del visor mientras está abierto.
      const buttons = [...(dialogRef.current?.querySelectorAll("button") ?? [])];
      const edge = e.shiftKey ? buttons[0] : buttons.at(-1);
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? buttons.at(-1) : buttons[0])?.focus();
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [onClose, goNext, goPrev]);

  /* Bloquea el scroll y devuelve el foco a la foto que abrió el visor */
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  /* Touch swipe */
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, t: e.timeStamp };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current.x - e.changedTouches[0].clientX;
    const speed = Math.abs(diff) / Math.max(1, e.timeStamp - touchStart.current.t);
    // Basta un gesto corto si es rápido.
    if (Math.abs(diff) < 60 && !(speed > 0.3 && Math.abs(diff) > 16)) return;
    if (diff > 0) goNext();
    else goPrev();
  };

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t("gallery.ariaModal", { title: categoryTitle, current: currentIndex + 1, total: images.length })}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
className="bg-[rgb(14_14_16/0.9)] backdrop-blur-2xl fixed inset-0 z-[60] flex items-center justify-center"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex h-[var(--header-h)] items-center justify-between px-[var(--gutter)] font-[560]">
        <span>
          {categoryTitle}{" "}
          <span className="ml-2 tabular-nums text-white/70">
            {currentIndex + 1} / {images.length}
          </span>
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="-mr-2 cursor-pointer px-2 py-3"
        >
          {t("gallery.cerrar")}
        </button>
      </div>

      {/* ── Image ── */}
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.img
          key={images[currentIndex]}
          src={images[currentIndex]}
          alt={t("gallery.imageAlt", { title: categoryTitle, num: currentIndex + 1 })}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          custom={direction}
          initial={{ opacity: 0, x: direction * 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -28 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="max-h-[calc(100svh-9rem)] max-w-[calc(100vw-1.5rem)] md:max-h-[calc(100svh-5.5rem)] md:max-w-[78vw] object-contain select-none pointer-events-none"
          draggable={false}
        />
      </AnimatePresence>

      {/* ── Prev arrow ── */}
      {currentIndex > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute bottom-3 left-3 flex size-12 cursor-pointer items-center justify-center md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2"
          aria-label={t("gallery.anterior")}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 4l-8 8 8 8" />
          </svg>
        </button>
      )}

      {/* ── Next arrow ── */}
      {currentIndex < images.length - 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute bottom-3 right-3 flex size-12 cursor-pointer items-center justify-center md:bottom-auto md:right-6 md:top-1/2 md:-translate-y-1/2"
          aria-label={t("gallery.siguiente")}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 4l8 8-8 8" />
          </svg>
        </button>
      )}
    </motion.div>
  );
}
