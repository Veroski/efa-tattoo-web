import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const ADDRESS =
  "Summit Tattoo & Piercing Barcelona, Carrer de Bonavista, 8, Gràcia, 08012 Barcelona";

interface LocationSectionProps {
  /**
   * i18n prefix for the copy. Expects `<prefix>.locationTitle`, `.locationDesc`
   * y `.locationQuote` — the rest of the keys are shared under `academy.*`.
   */
  copyPrefix?: string;
}

export default function LocationSection({
  copyPrefix = "academy",
}: LocationSectionProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [near, setNear] = useState(false);
  const map = useRef<HTMLDivElement>(null);

  // El mapa de Google pesa más que el resto de la página: se carga solo si alguien llega hasta él.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "50% 0px" });
    io.observe(map.current!);
    return () => io.disconnect();
  }, []);

  const googleMapsNavigationUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

  const handleCopy = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="wrap grid items-center gap-12 py-[var(--section)] lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <h2 className="headline">{t(`${copyPrefix}.locationTitle`)}</h2>
        <p className="lede mt-6">
          {t("academy.locationCity")}
          <br />
          {t("academy.locationAddress")}
          <br />
          {t("academy.locationDistrict")}
        </p>
        <p className="copy mt-4 !max-w-[42ch]">{t(`${copyPrefix}.locationDesc`)}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={googleMapsNavigationUrl} target="_blank" rel="noreferrer" className="btn">
            {t("academy.locationDirections")}
          </a>
          <button type="button" onClick={handleCopy} className="btn btn-line" aria-live="polite">
            {copied ? t("academy.locationCopied") : t("academy.locationCopy")}
          </button>
        </div>
      </div>
      <div ref={map} className="melt relative -mx-[var(--gutter)] min-h-[24rem] lg:col-span-7 lg:mx-0 lg:min-h-[34rem]">
        {near && <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          title={`${t(`${copyPrefix}.locationTitle`)}, Barcelona`}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.94)_contrast(1.05)_brightness(0.8)]"
        />}
      </div>
    </section>
  );
}
