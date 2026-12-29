import { useRef } from "react";
import { Link } from "react-router-dom";
import AuraScene from "@/components/aura/AuraScene";
import Reveal from "@/components/shared/Reveal";

interface ChapterProps {
  name: string;
  text: string;
  cta: string;
  to: string;
  image: { src: string; alt: string; width: number; height: number };
  /** Lado en el que se escribe el nombre; la figura queda al otro. */
  side: "left" | "right";
  figure?: string;
  /** Cuerpo del nombre; los largos necesitan uno menor. */
  size?: string;
}

/** Una pieza, su nombre y una frase. Nada más. */
export default function Chapter({ name, text, cta, to, image, side, figure, size = "text-[min(22vw,9rem)] md:text-[clamp(8rem,17vw,19rem)]" }: ChapterProps) {
  const right = side === "right";
  const title = useRef<HTMLHeadingElement>(null);
  return (
    <AuraScene
      {...image}
      name={title}
      className="h-[165svh]"
      figure={
        figure ??
        `left-1/2 top-[5svh] h-[69svh] w-auto -translate-x-1/2 md:top-[-2svh] md:h-[104svh] ${
          right ? "md:left-[36%]" : "md:left-[64%]"
        }`
      }
    >
      <div
        className={`wrap absolute inset-x-0 bottom-8 flex flex-col md:bottom-[9svh] ${
          right ? "md:items-end md:text-right" : "md:items-start"
        }`}
      >
        {/* El lienzo lo escribe sobre la figura; sin WebGL se lee aquí tal cual. */}
        <h2 ref={title} className={`script ${right ? "pl-[0.12em] md:pl-0" : "pl-[0.12em]"} ${size}`}>
          {name}
        </h2>
        <Reveal delay={120} className="mt-3 md:mt-6">
          <p className="lede max-w-[30ch]">{text}</p>
          <Link to={to} className="btn btn-line mt-6">
            {cta}
          </Link>
        </Reveal>
      </div>
    </AuraScene>
  );
}
