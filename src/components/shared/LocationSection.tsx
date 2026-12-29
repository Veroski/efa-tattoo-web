import { useState } from "react";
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
    <section className="on-ink">
      <div className="grid lg:min-h-[42rem] lg:grid-cols-2">
        <div className="wrap flex flex-col justify-between gap-12 py-16 md:py-20">
          <h2 className="display">{t(`${copyPrefix}.locationTitle`)}</h2>
          <div>
            <p className="lede">
              {t("academy.locationCity")}
              <br />
              {t("academy.locationAddress")}
              <br />
              {t("academy.locationDistrict")}
            </p>
            <p className="copy mt-6 !max-w-[46ch]">{t(`${copyPrefix}.locationDesc`)}</p>
            <p className="copy mt-3 !max-w-[46ch]">{t(`${copyPrefix}.locationQuote`)}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={googleMapsNavigationUrl} target="_blank" rel="noreferrer" className="btn">
                {t("academy.locationDirections")}
              </a>
              <button type="button" onClick={handleCopy} className="btn btn-line" aria-live="polite">
                {copied ? t("academy.locationCopied") : t("academy.locationCopy")}
              </button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[26rem] bg-coal">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            title={`${t(`${copyPrefix}.locationTitle`)}, Barcelona`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.92)]"
          />
        </div>
      </div>
    </section>
  );
}
