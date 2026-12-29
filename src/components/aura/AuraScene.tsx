import { type ReactNode, useEffect, useRef } from "react";
import { addScene } from "@/components/aura/engine";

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
  children,
}: AuraSceneProps) {
  const section = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(
    () => addScene({ section: section.current!, img: img.current! }),
    [src],
  );

  return (
    <section ref={section} aria-label={label} className={`relative ${className}`}>
      <div className="sticky top-0 h-svh min-h-[32rem] overflow-hidden">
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
        {children}
      </div>
    </section>
  );
}
