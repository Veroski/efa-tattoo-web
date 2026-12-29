import { useEffect, useRef } from "react";
import { startAura } from "@/components/aura/engine";

/** Atmósfera común a toda la web; decorativa. */
export default function AuraCanvas() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // El contexto se pierde al desmontar, así que cada montaje estrena su propio <canvas>.
    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full";
    host.current!.append(canvas);
    const stop = startAura(canvas);
    return () => {
      stop();
      canvas.remove();
    };
  }, []);

  return <div ref={host} aria-hidden="true" className="aura-sky" />;
}
