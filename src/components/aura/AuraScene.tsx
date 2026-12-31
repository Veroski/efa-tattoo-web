import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { addScene } from "@/components/aura/engine";

/** Figuras de línea que la aguja repasa al entrar. */
const INKED = new Set(["fine", "butterfly", "dragon"].map((key) => `/img/aura/${key}.webp`));

/** Piezas sombreadas: el trazo claro de la aguja las volvía un negativo, así que las descubre una luz. */
const SHADED = new Set(["adam", "golden"].map((key) => `/img/aura/${key}.webp`));

interface AuraSceneProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Coloca la figura; el lienzo la dibuja exactamente en ese hueco. */
  figure: string;
  /** Alto total: lo que pase de 100svh es tiempo que la escena se queda quieta. */
  className?: string;
  priority?: boolean;
  label?: string;
  /** Rótulo que el lienzo escribe sobre la figura. */
  name?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export default function AuraScene({
  src,
  alt,
  width,
  height,
  figure,
  className = "h-[150svh]",
  priority = false,
  label,
  name,
  children,
}: AuraSceneProps) {
  const section = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(
    () => addScene({
        section: section.current!,
        img: img.current!,
        ink: INKED.has(src) ? src.replace("aura/", "aura/ink/") : undefined,
        shaded: SHADED.has(src),
        name: name?.current,
      }),
    [src, name],
  );

  return (
    <section ref={section} aria-label={label} className={`relative ${className}`}>
      <div className="sticky top-0 h-svh min-h-[32rem] overflow-hidden">
        <picture className="contents">
          <source media="(max-width: 767px)" type="image/avif" srcSet={src.replace(".webp", "-m.avif")} />
          <source media="(max-width: 767px)" srcSet={src.replace(".webp", "-m.webp")} />
          <img
            ref={img}
            src={src}
            alt={alt}
            width={width}
            height={height}
            fetchPriority={priority ? "high" : undefined}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={`aura-figure ${figure}`}
          />
        </picture>
        {children}
      </div>
    </section>
  );
}
