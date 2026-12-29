import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** "wipe" descubre la foto de arriba abajo; "rise" es la entrada normal del texto. */
  kind?: "rise" | "wipe";
  delay?: number;
}

/**
 * Entrada única al hacer scroll. El HTML sale visible del prerender y solo se
 * oculta, ya en el navegador, lo que todavía queda por debajo de la pantalla.
 */
export default function Reveal({ children, className = "", kind = "rise", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"out" | "in" | undefined>();

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    setState("out");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("in");
        io.disconnect();
      },
      // El margen superior enorme cubre los saltos (ancla, tecla Fin): lo que queda arriba también se muestra.
      { rootMargin: "100000px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state}
      className={`${kind === "wipe" ? "reveal-wipe" : "reveal"} ${className}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
