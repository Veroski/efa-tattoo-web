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
}

/** Una pieza, su nombre y una frase. Nada más. */
export default function Chapter({ name, text, cta, to, image, side, figure }: ChapterProps) {
  const right = side === "right";
  return (
    <AuraScene
      {...image}
      className="h-[165svh]"
      figure={
        figure ??
        `left-1/2 top-[6svh] h-[78svh] w-auto -translate-x-1/2 md:top-[-2svh] md:h-[104svh] ${
          right ? "md:left-[36%]" : "md:left-[64%]"
        }`
      }
    >
      <div
        className={`wrap absolute inset-x-0 bottom-9 flex flex-col md:bottom-[12svh] ${
          right ? "md:items-end md:text-right" : "md:items-start"
        }`}
      >
        <Reveal>
          <h2 className="script -ml-[0.08em] pr-[0.1em] text-[min(16.5vw,8rem)] md:text-[clamp(6rem,11.5vw,13rem)]">
            {name}
          </h2>
        </Reveal>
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
