import { useState } from "react";
import { useTranslation } from "react-i18next";
import DragStrip from "@/components/shared/DragStrip";

export interface AcademyVideo {
  id: number;
  title: string;
  description: string;
  mediaSrc: string;
  mediaSrcMobile: string;
  posterSrc: string;
}

/** Los vídeos no se descargan hasta que alguien pulsa; solo suena uno a la vez. */
export default function VideoStrip({ label, videos }: { label: string; videos: AcademyVideo[] }) {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <DragStrip label={label} className="mt-10 gap-4 md:mt-14 md:gap-6">
      {videos.map((video) => (
        <li key={video.id} className="w-[min(68vw,19rem)] shrink-0 snap-center">
          <div className="relative aspect-[9/16] overflow-hidden bg-ink">
            {playing === video.id ? (
              <video
                autoPlay
                controls
                playsInline
                poster={video.posterSrc}
                className="h-full w-full object-cover"
                onEnded={() => setPlaying(null)}
              >
                <source media="(max-width: 768px)" src={video.mediaSrcMobile} type="video/mp4" />
                <source src={video.mediaSrc} type="video/mp4" />
              </video>
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(video.id)}
                aria-label={`${t("academy.play")}: ${video.title}`}
                className="group block h-full w-full cursor-pointer focus-visible:-outline-offset-4"
              >
                <img
                  src={video.posterSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="mono h-full w-full object-cover transition-[filter] duration-300 [@media(hover:hover)]:group-hover:filter-none"
                />
                <span className="absolute bottom-4 left-4 bg-white px-4 py-2.5 font-[560] tracking-[-0.02em] text-ink transition-transform duration-150 ease-out group-active:scale-[0.97]">
                  {t("academy.play")}
                </span>
              </button>
            )}
          </div>
          <h3 className="mt-4 text-xl font-[600] leading-[1.1] tracking-[-0.035em]">{video.title}</h3>
          <p className="copy mt-2 !text-base">{video.description}</p>
        </li>
      ))}
    </DragStrip>
  );
}
