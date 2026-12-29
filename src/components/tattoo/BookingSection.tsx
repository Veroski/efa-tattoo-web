import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { HOME } from "@/content/home";
import { GOOGLE_REVIEWS } from "@/content/reviews";
import { useLang } from "@/i18n";
import { businessNode } from "@/seo/schemas";

type CityOption = "" | "barcelona" | "zurich";
type FormStatus = "idle" | "loading" | "success" | "error";

interface BookingFormData {
  full_name: string;
  phone: string;
  email: string;
  city: CityOption;
  tattoo_idea: string;
  body_zone: string;
  availability: "Lo antes posible" | "Próximas semanas" | "Fecha concreta" | "";
  specific_date: string;
  additional_info: string;
}

const MAX_FILE_BYTES = 3 * 1024 * 1024; // 3 MB — keeps base64 body under Vercel's 4.5 MB limit
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const initial: BookingFormData = {
  full_name: "",
  phone: "",
  email: "",
  city: "",
  tattoo_idea: "",
  body_zone: "",
  availability: "",
  specific_date: "",
  additional_info: "",
};

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Rating + reviews for the business, declared on this page because this is where the
 * reviews are actually rendered — Google requires the markup to match visible content.
 */
const reviewsSchema = {
  "@context": "https://schema.org",
  ...businessNode("es"),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    bestRating: "5",
    worstRating: "1",
    reviewCount: "11",
  },
  review: GOOGLE_REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5", worstRating: "1" },
    reviewBody: r.text,
  })),
};

/** Dibujos sacados de tatuajes de la galería, como una lámina de flash. */
const FLASH = [
  { key: "dog", width: 495, height: 527 },
  { key: "venus", width: 376, height: 498 },
  { key: "butterfly", width: 418, height: 693 },
];

/** Al enviar, la sección encoge: sin esto el aviso quedaría por encima de la pantalla. */
const showThanks = (el: HTMLElement | null) => el?.scrollIntoView({ behavior: "instant" });

interface BookingSectionProps {
  /** En la portada va con su propio título y sin la lista de reseñas, que ya sale antes. */
  landing?: boolean;
}

export default function BookingSection({ landing = false }: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormData>(initial);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set =
    (k: keyof BookingFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const { t } = useTranslation();
  const copy = HOME[useLang()];

  const validateAndSetFile = (file: File | null) => {
    setImageError("");
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      setImageError(t("booking.imageError1"));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setImageError(t("booking.imageError2"));
      return;
    }
    setImageFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0] ?? null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSetFile(e.dataTransfer.files?.[0] ?? null);
  };

  const removeFile = () => {
    setImageFile(null);
    setImageError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      let tattoo_img_url = "";

      if (imageFile) {
        const base64 = await readFileAsBase64(imageFile);
        const uploadRes = await fetch("/api/upload-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64, filename: imageFile.name, contentType: imageFile.type }),
        });
        if (!uploadRes.ok) throw new Error("Upload failed");
        const uploadData = await uploadRes.json();
        tattoo_img_url = uploadData.url ?? "";
      }

      let availability: string = form.availability;
      if (form.availability === "Fecha concreta" && form.specific_date) {
        const [y, m, d] = form.specific_date.split("-");
        availability = `Fecha concreta: ${d}/${m}/${y}`;
      }

      const res = await fetch("/api/ghl/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, availability, tattoo_img_url }),
      });
      if (!res.ok) throw new Error("Error");
      setStatus("success");
      if (typeof (window as any).fbq === "function") {
        (window as any).fbq("track", "Lead");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section id="reserva" className="paper wrap grid min-h-[70svh] content-center py-24 md:py-36" role="status" ref={showThanks}>
        <p className="display">{t("booking.successTitle")}</p>
        <p className="lede mt-6 max-w-[34ch]">{t("booking.successText")}</p>
      </section>
    );
  }

  return (
    <>
      <section
        id="reserva"
        className="paper wrap grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 overflow-hidden py-[clamp(4.5rem,8vw,8rem)] lg:grid-cols-12"
      >
        <header className="lg:col-span-12">
          <h2 className="script pl-[0.12em] text-[min(12.4vw,7rem)] md:text-[clamp(7rem,13vw,15rem)]">{copy.formTitle}</h2>
          <p className="lede mt-3 max-w-[40ch]">{copy.formText}</p>
        </header>
        <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-7">
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
            <div>
              <label htmlFor="b-name" className="field-label">{t("booking.name")}</label>
              <input
                id="b-name"
                type="text"
                required
                autoComplete="name"
                placeholder={t("booking.namePlaceholder")}
                value={form.full_name}
                onChange={set("full_name")}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="b-city" className="field-label">{t("booking.city")}</label>
              <select id="b-city" required value={form.city} onChange={set("city")} className="field">
                <option value="" disabled>{t("booking.cityPlaceholder")}</option>
                <option value="barcelona">Barcelona</option>
                <option value="zurich">Zurich</option>
              </select>
            </div>
            <div>
              <label htmlFor="b-phone" className="field-label">{t("booking.phone")}</label>
              <input
                id="b-phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder={t("booking.phonePlaceholder")}
                value={form.phone}
                onChange={set("phone")}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="b-email" className="field-label">{t("booking.email")}</label>
              <input
                id="b-email"
                type="email"
                required
                autoComplete="email"
                placeholder={t("booking.emailPlaceholder")}
                value={form.email}
                onChange={set("email")}
                className="field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="b-idea" className="field-label">{t("booking.idea")}</label>
            <textarea
              id="b-idea"
              rows={3}
              required
              placeholder={t("booking.ideaPlaceholder")}
              value={form.tattoo_idea}
              onChange={set("tattoo_idea")}
              className="field resize-y"
            />
          </div>

          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
            <div>
              <label htmlFor="b-zone" className="field-label">{t("booking.zone")}</label>
              <input
                id="b-zone"
                type="text"
                required
                autoComplete="off"
                placeholder={t("booking.zonePlaceholder")}
                value={form.body_zone}
                onChange={set("body_zone")}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="b-availability" className="field-label">{t("booking.availability")}</label>
              <select
                id="b-availability"
                required
                value={form.availability}
                onChange={set("availability")}
                className="field"
              >
                <option value="" disabled>{t("booking.availabilityPlaceholder")}</option>
                <option value="Lo antes posible">{t("booking.availOpt1")}</option>
                <option value="Próximas semanas">{t("booking.availOpt2")}</option>
                <option value="Fecha concreta">{t("booking.availOpt3")}</option>
              </select>
              {form.availability === "Fecha concreta" && (
                <input
                  id="b-specific-date"
                  type="date"
                  required
                  aria-label={t("booking.dateLabel")}
                  value={form.specific_date}
                  onChange={set("specific_date")}
                  min={new Date().toISOString().split("T")[0]}
                  className="field"
                />
              )}
            </div>
          </div>

          <div>
            <label htmlFor="b-extra" className="field-label">
              {t("booking.extra")} {t("booking.extraOptional")}
            </label>
            <textarea
              id="b-extra"
              rows={2}
              placeholder={t("booking.extraPlaceholder")}
              value={form.additional_info}
              onChange={set("additional_info")}
              className="field resize-y"
            />
          </div>

          <div>
            <p className="field-label" id="b-image-label">
              {t("booking.imageLabel")} {t("booking.extraOptional")}
            </p>
            {imageFile ? (
              <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-hair px-5 py-4">
                <span className="truncate font-[560]">{imageFile.name}</span>
                <button type="button" onClick={removeFile} className="link shrink-0 cursor-pointer">
                  {t("booking.imageRemove")}
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-describedby="b-image-label"
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`mt-3 block w-full cursor-pointer rounded-2xl border border-dashed px-5 py-8 text-center transition-colors duration-200 ${
                  isDragging ? "border-fg bg-fg/10" : "border-fg/40 hover:border-fg"
                }`}
              >
                {t("booking.imageHint")}
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              tabIndex={-1}
              accept=".png,.jpg,.jpeg,image/png,image/jpeg"
              onChange={handleFileChange}
              className="sr-only"
              aria-label={t("booking.imageLabel")}
            />
            {imageError && <p role="alert" className="mt-3 font-[560] text-[#a3190f]">{imageError}</p>}
          </div>

          {status === "error" && <p role="alert" className="font-[560] text-[#a3190f]">{t("booking.errorMsg")}</p>}

          <button type="submit" disabled={status === "loading"} className="btn w-full sm:w-auto sm:min-w-[16rem]">
            {status === "loading" ? t("booking.submitting") : t("booking.submit")}
          </button>
        </form>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="flash" aria-hidden="true">
            {FLASH.map(({ key, width, height }) => (
              <img key={key} src={`/img/aura/flash-${key}.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" />
            ))}
          </div>
          <div className="mt-10 space-y-4">
            <h2 className="title">{t("booking.infoTitle")}</h2>
            <p className="copy">
              {t("booking.infoP1Pre")}
              <strong className="font-[560] text-fg">{t("booking.infoP1Highlight")}</strong>
              {t("booking.infoP1Post")}
            </p>
            <p className="copy">
              {t("booking.infoP2Pre")}
              <strong className="font-[560] text-fg">{t("booking.infoP2Highlight")}</strong>
              {t("booking.infoP2Post")}
            </p>
            <p className="copy">{t("booking.infoP3")}</p>
          </div>
        </aside>
      </section>

      {!landing && <section className="wrap py-[var(--section)]">
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(reviewsSchema)}</script>
        </Helmet>
        <h2 className="headline max-w-[14ch]">{t("booking.reviewsTitle")}</h2>
        <p className="lede mt-4">{t("booking.reviewsSubtitle")}</p>
        <div className="mt-12 gap-6 md:columns-2 xl:columns-3">
          {GOOGLE_REVIEWS.map((review) => (
            <figure key={review.id} className="glass mb-6 break-inside-avoid rounded-2xl p-6">
              <blockquote lang="es" className="copy !text-mist">{review.text}</blockquote>
              <figcaption className="copy mt-3">
                {review.name}, {review.time}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>}
    </>
  );
}
