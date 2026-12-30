import AuraScene from "@/components/aura/AuraScene";

type FigureKey = "dragon" | "butterfly" | "fine" | "eagle" | "husky" | "enric" | "mentor";
interface Figure {
  width: number;
  height: number;
  /** Sitio en pantallas anchas. */
  place: string;
  /** Arranque en móvil: sube las piezas que quedarían bajo el título. */
  top?: string;
}

const FIGURES: Record<FigureKey, Figure> = {
  dragon: { width: 1768, height: 2237, place: "md:left-[70%] md:top-[-6svh] md:h-[104svh]" },
  butterfly: { width: 1193, height: 1943, place: "md:left-[66%] md:top-[-8svh] md:h-[112svh]" },
  fine: { width: 1414, height: 2012, place: "md:left-[70%] md:top-[2svh] md:h-[104svh]" },
  eagle: { width: 1041, height: 2220, top: "top-[-5svh]", place: "md:left-[68%] md:top-[-6svh] md:h-[108svh] md:portrait:left-[72%] md:portrait:h-[80svh]" },
  husky: { width: 1112, height: 2004, top: "top-[-13svh]", place: "md:left-[68%] md:top-[-8svh] md:h-[108svh] md:portrait:h-[80svh]" },
  enric: { width: 1589, height: 2181, place: "md:left-[66%] md:top-[4svh] md:h-[106svh]" },
  mentor: { width: 1800, height: 2700, place: "md:left-[68%] md:top-[-14svh] md:h-[128svh]" },
};

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Pieza que sale de la oscuridad. Sin ella, la cabecera es solo texto sobre humo. */
  image?: FigureKey;
  /** Vacío si es decorativa. */
  alt?: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, image, alt = "", children }: PageHeaderProps) {
  const text = (
    <>
      <h1 className="display max-w-[14ch] whitespace-pre-line">{title}</h1>
      {subtitle && <p className="lede mt-4 max-w-[34ch]">{subtitle}</p>}
      {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
    </>
  );
  if (!image) return <section className="wrap pb-8 pt-36 md:pb-10 md:pt-48">{text}</section>;

  const { width, height, place, top = "top-[5svh]" } = FIGURES[image];
  return (
    <AuraScene
      src={`/img/aura/${image}.webp`}
      alt={alt}
      width={width}
      height={height}
      priority
      className="h-svh min-h-[32rem]"
      figure={`left-1/2 ${top} h-[72svh] w-auto -translate-x-1/2 ${place}`}
    >
      <div className="wrap absolute inset-x-0 bottom-10 md:bottom-[12svh]">{text}</div>
    </AuraScene>
  );
}
