import { useState } from "react";
import { Link } from "react-router-dom";
import { HOME } from "@/content/home";
import { SERVICES, SERVICE_KEYS, type ServiceKey } from "@/content/services";
import { useLang } from "@/i18n";
import { pagePath } from "@/seo/pages";

const PHOTOS: Record<ServiceKey, { src: string; position: string }> = {
  fineLine: { src: "/img/ui/service-fine-line.webp", position: "50% 38%" },
  microRealism: { src: "/img/ui/service-micro-realism.webp", position: "50% 50%" },
  petPortraits: { src: "/img/ui/service-pets.webp", position: "50% 50%" },
};

/**
 * En escritorio los tres nombres comparten una sola foto, que cambia por lamas al
 * señalar cada uno. En móvil cada servicio lleva su foto debajo.
 */
export default function ServiceStage() {
  const lang = useLang();
  const copy = HOME[lang];
  const [active, setActive] = useState<ServiceKey>("fineLine");
  const [previous, setPrevious] = useState<ServiceKey | null>(null);

  const show = (key: ServiceKey) => {
    if (key === active) return;
    setPrevious(active);
    setActive(key);
  };

  return (
    <section className="on-ink relative overflow-hidden py-20 lg:flex lg:min-h-[min(100svh,64rem)] lg:flex-col lg:justify-between lg:py-10">
      <h2 className="wrap title relative z-10">{copy.servicesTitle}</h2>

      <ul className="mt-8 space-y-14 lg:mt-0 lg:space-y-0">
        {SERVICE_KEYS.map((key) => {
          const service = SERVICES[lang][key];
          const isActive = key === active;
          return (
            <li key={key}>
              <Link
                to={pagePath(key, lang)}
                onPointerEnter={(e) => e.pointerType === "mouse" && show(key)}
                onFocus={() => show(key)}
                className="group flex flex-col-reverse focus-visible:outline-none lg:block"
              >
                <h3
                  className={`wrap relative z-10 mt-3 block text-[clamp(3rem,15.2vw,7rem)] font-[620] leading-[0.9] tracking-[-0.068em]
                    lg:mix-blend-difference underline-offset-[0.08em] group-focus-visible:underline
                    lg:mt-0 lg:text-[clamp(5rem,9.6vw,11.5rem)] lg:transition-opacity lg:duration-200 ${
                      isActive ? "" : "lg:opacity-45"
                    }`}
                >
                  {service.menu}
                </h3>
                <span
                  className={`block overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:w-[44vw] ${
                    isActive ? "lg:z-[2]" : previous === key ? "lg:z-[1]" : "lg:invisible"
                  } ${isActive && previous ? "lg:slats" : ""}`}
                >
                  <img
                    src={PHOTOS[key].src}
                    alt={copy.serviceAlt[key]}
                    width={1400}
                    height={1867}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
                    style={{ objectPosition: PHOTOS[key].position }}
                  />
                </span>
              </Link>
              <p className="wrap copy mt-4 lg:hidden">{copy.serviceText[key]}</p>
            </li>
          );
        })}
      </ul>

      <div className="wrap relative z-10 mt-14 flex flex-col items-start gap-5 lg:mt-0 lg:w-[52vw]">
        <p className="lede hidden max-w-[30ch] lg:block">{copy.serviceText[active]}</p>
        <Link to={pagePath("gallery", lang)} className="btn btn-line">
          {copy.galleryLink}
        </Link>
      </div>
    </section>
  );
}
