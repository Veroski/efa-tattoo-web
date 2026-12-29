import { useState, type ChangeEvent, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { faqNode } from "@/seo/schemas";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/layout/Header";
import FooterStrip from "@/components/shared/FooterStrip";
import FaqList from "@/components/shared/FaqList";
import LocationSection from "@/components/shared/LocationSection";
import Reveal from "@/components/shared/Reveal";
import SteelPlate from "@/components/shared/SteelPlate";
import VideoStrip, { type AcademyVideo } from "@/components/academy/VideoStrip";

const ACADEMY_GALLERY_MEDIA = [
  {
    id: 1,
    mediaSrc: "/videos/academy/testimonio_1-v2.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_1-v2.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_1-v2.webp",
  },
  {
    id: 2,
    mediaSrc: "/videos/academy/testimonio_2-v2.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_2-v2.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_2-v2.webp",
  },
  {
    id: 3,
    mediaSrc: "/videos/academy/testimonio_3-v2.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_3-v2.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_3-v2.webp",
  },
  {
    id: 4,
    mediaSrc: "/videos/academy/testimonio_4-v2.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_4-v2.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_4-v2.webp",
  },
  {
    id: 5,
    mediaSrc: "/videos/academy/testimonio_5-v2.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_5-v2.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_5-v2.webp",
  },
  {
    id: 6,
    mediaSrc: "/videos/academy/testimonio_6-v4.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_6-v4.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_6-v4.webp",
  },
  {
    id: 7,
    mediaSrc: "/videos/academy/testimonio_7-v3.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_7-v3.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_7-v3.webp",
  },
  {
    id: 8,
    mediaSrc: "/videos/academy/testimonio_8-v3.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_8-v3.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_8-v3.webp",
  },
  {
    id: 9,
    mediaSrc: "/videos/academy/testimonio_9-v1.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_9-v1.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_9-v1.webp",
  },
  {
    id: 10,
    mediaSrc: "/videos/academy/testimonio_10-v1.mp4",
    mediaSrcMobile: "/videos/academy/testimonio_10-v1.mobile.mp4",
    posterSrc: "/videos/academy/posters/testimonio_10-v1.webp",
  }
] as const;

const ACADEMY_STORY_IMAGES = {
  action: "/img/Academy/action.webp",
  guidedPractice: "/img/Academy/guided-practice.webp",
  setup: "/img/Academy/setup.webp",
  mentoring: "/img/Academy/mentoring.webp",
  studio: "/img/Academy/studio.webp",
  detail: "/img/Academy/detail.webp",
  technique: "/img/Academy/technique.webp",
  livePractice: "/img/Academy/live-practice.webp",
  precision: "/img/Academy/precision.webp",
  artists: "/img/Academy/artists.webp",
} as const;

type TattooExperience = "" | "menos_6_meses" | "6_12_meses" | "mas_1_año";
type MainDifficulty =
  | ""
  | "trazo_limpio"
  | "curacion_durabilidad"
  | "seguridad_confianza"
  | "conseguir_clientes";
type CanAttendWeekend = "" | "si" | "no";
type BudgetRange = "" | "menos_1000" | "1000_1500" | "mas_1500";
type FormStatus = "idle" | "loading" | "success" | "error";

type AcademyFormData = {
  full_name: string;
  email: string;
  phone: string;
  tattoo_experience: TattooExperience;
  main_difficulty: MainDifficulty;
  main_goal: string;
  can_attend_weekend: CanAttendWeekend;
  budget_range: BudgetRange;
};

type Option<T extends string> = { value: T; label: string };

const initialForm: AcademyFormData = {
  full_name: "",
  email: "",
  phone: "",
  tattoo_experience: "",
  main_difficulty: "",
  main_goal: "",
  can_attend_weekend: "",
  budget_range: "",
};

function SelectField<T extends string>({
  id,
  name,
  label,
  value,
  options,
  placeholder,
  onChange,
}: {
  id: string;
  name: keyof AcademyFormData;
  label: string;
  value: T;
  options: Option<T>[];
  placeholder: string;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select id={id} name={name} value={value} onChange={onChange} required className="field">
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function SegmentedChoices<T extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: keyof AcademyFormData;
  value: T;
  options: Option<T>[];
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
}) {
  return (
    <div className="flex gap-2">
      {options.map((option) => {
        const checked = value === option.value;
        return (
          <label
            key={option.value}
            className={`flex min-h-[3.25rem] flex-1 cursor-pointer select-none items-center justify-center border px-4 text-lg font-[560] tracking-[-0.02em]
              transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 ${
                checked ? "border-white bg-white text-ink" : "border-white/45 hover:border-white"
              }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={checked}
              onChange={onChange}
              required
              className="sr-only"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}

function AcademyForm() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<AcademyFormData>(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");

  const experienceOptions: Option<TattooExperience>[] = [
    { value: "menos_6_meses", label: t("academy.expOpt1") },
    { value: "6_12_meses", label: t("academy.expOpt2") },
    { value: "mas_1_año", label: t("academy.expOpt3") },
  ];

  const difficultyOptions: Option<MainDifficulty>[] = [
    { value: "trazo_limpio", label: t("academy.diffOpt1") },
    { value: "curacion_durabilidad", label: t("academy.diffOpt2") },
    { value: "seguridad_confianza", label: t("academy.diffOpt3") },
    { value: "conseguir_clientes", label: t("academy.diffOpt4") },
  ];

  const weekendOptions: Option<CanAttendWeekend>[] = [
    { value: "si", label: t("academy.weekendYes") },
    { value: "no", label: t("academy.weekendNo") },
  ];

  const budgetOptions: Option<BudgetRange>[] = [
    { value: "menos_1000", label: t("academy.budgetOpt1") },
    { value: "1000_1500", label: t("academy.budgetOpt2") },
    { value: "mas_1500", label: t("academy.budgetOpt3") },
  ];

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/ghl/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setFormData(initialForm);
      if (typeof (window as any).fbq === "function") {
        (window as any).fbq("track", "Lead", { content_name: "Academy" });
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status">
        <h3 className="headline">{t("academy.successTitle")}</h3>
        <p className="lede mt-5 max-w-[34ch]">{t("academy.successText")}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-line mt-8">
          {t("academy.successReset")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="academy-full-name" className="field-label">
          {t("academy.formName")}
        </label>
        <input
          id="academy-full-name"
          type="text"
          name="full_name"
          required
          autoComplete="name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder={t("academy.formNamePlaceholder")}
          className="field"
        />
      </div>

      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        <div>
          <label htmlFor="academy-email" className="field-label">
            {t("academy.formEmail")}
          </label>
          <input
            id="academy-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t("academy.formEmailPlaceholder")}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="academy-phone" className="field-label">
            {t("academy.formPhone")}
          </label>
          <input
            id="academy-phone"
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder={t("academy.formPhonePlaceholder")}
            className="field"
          />
        </div>
        <SelectField
          id="academy-tattoo-experience"
          name="tattoo_experience"
          label={t("academy.formExperience")}
          value={formData.tattoo_experience}
          options={experienceOptions}
          placeholder={t("academy.formExperiencePlaceholder")}
          onChange={handleChange}
        />
        <SelectField
          id="academy-main-difficulty"
          name="main_difficulty"
          label={t("academy.formDifficulty")}
          value={formData.main_difficulty}
          options={difficultyOptions}
          placeholder={t("academy.formDifficultyPlaceholder")}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="academy-main-goal" className="field-label">
          {t("academy.formGoal")}
        </label>
        <textarea
          id="academy-main-goal"
          name="main_goal"
          rows={3}
          required
          value={formData.main_goal}
          onChange={handleChange}
          placeholder={t("academy.formGoalPlaceholder")}
          className="field resize-y"
        />
      </div>

      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:items-end">
        <fieldset>
          <legend className="field-label mb-3">{t("academy.formWeekend")}</legend>
          <SegmentedChoices
            name="can_attend_weekend"
            value={formData.can_attend_weekend}
            options={weekendOptions}
            onChange={handleChange}
          />
        </fieldset>
        <SelectField
          id="academy-budget-range"
          name="budget_range"
          label={t("academy.formBudget")}
          value={formData.budget_range}
          options={budgetOptions}
          placeholder={t("academy.formBudgetPlaceholder")}
          onChange={handleChange}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="font-[560] text-[#ff8d83]">
          {t("academy.formError")}
        </p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn w-full sm:w-auto sm:min-w-[16rem]">
        {status === "loading" ? t("academy.formSubmitting") : t("academy.formSubmit")}
      </button>
      <p className="copy !text-label">
        {t("academy.formConsent")} {t("academy.refundNotice")}{" "}
        <Link to="/politica-devoluciones" className="underline underline-offset-2">
          {t("academy.refundNoticeLink")}
        </Link>
        .
      </p>
    </form>
  );
}

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Seminario Fine Line EFA Tattoo",
  "description": "Formación intensiva presencial de 2 días para tatuadores. Línea fina, microrealismo, práctica en piel real y profesionalización.",
  "url": "https://www.efa-tattoo.com/academy",
  "provider": { "@type": "Organization", "name": "EFA Tattoo", "url": "https://www.efa-tattoo.com" },
  "courseMode": "onsite",
  "educationalLevel": "Advanced",
  "inLanguage": "es",
  "about": ["Tatuaje fine line", "Línea fina", "Microrealismo"],
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "onsite",
    "location": {
      "@type": "Place",
      "name": "Summit Tattoo & Piercing Barcelona",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Carrer de Bonavista, 8",
        "addressLocality": "Barcelona",
        "addressRegion": "Catalonia",
        "postalCode": "08012",
        "addressCountry": "ES"
      }
    }
  }
};

export default function AcademyPage() {
  const { t } = useTranslation();

  const galleryTextItems = t("academy.galleryVideoItems", { returnObjects: true }) as Array<{
    title: string;
    description: string;
    meta: string;
  }>;

  const videos: AcademyVideo[] = ACADEMY_GALLERY_MEDIA.map((media, index) => ({
    ...media,
    title: galleryTextItems[index]?.title ?? `Video ${index + 1}`,
    description: galleryTextItems[index]?.description ?? "",
  }));

  const featureItems = t("academy.features", { returnObjects: true }) as Array<{ title: string; description: string }>;
  const day1Items = t("academy.day1Items", { returnObjects: true }) as string[];
  const day2Items = t("academy.day2Items", { returnObjects: true }) as string[];
  const studentProfileItems = t("academy.profileItems", { returnObjects: true }) as string[];
  const faqs = t("academy.faqs", { returnObjects: true }) as Array<{ question: string; answer: string }>;

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(courseSchema)}</script>
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", ...faqNode(faqs) })}</script>
      </Helmet>
      <Header tone="ink" />

      <SteelPlate priority>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <h1 className="display whitespace-pre-line lg:col-span-7">{t("academy.heroTitle")}</h1>
          <div className="lg:col-span-5">
            <p className="lede">{t("academy.heroSubtitle")}</p>
            <a href="#academy-contact" className="btn mt-6">
              {t("academy.heroCta")}
            </a>
          </div>
        </div>
      </SteelPlate>

      <section className="on-paper wrap grid gap-10 py-[var(--section)] md:grid-cols-12 md:gap-8">
        <h2 className="display md:col-span-12">{t("academy.proposalTitle")}</h2>
        <Reveal kind="wipe" className="md:col-span-7 md:row-start-2">
          <img
            src={ACADEMY_STORY_IMAGES.guidedPractice}
            alt="Práctica guiada durante un seminario EFA Tattoo"
            loading="lazy"
            decoding="async"
            className="mono aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <div className="space-y-6 md:col-span-4 md:col-start-9 md:row-start-2 md:self-end">
          <p className="copy">{t("academy.proposalDesc")}</p>
          <p className="title">{t("academy.proposalQuote")}</p>
        </div>
      </section>

      <section id="academy-info" className="on-ink">
        <img
          src={ACADEMY_STORY_IMAGES.action}
          alt="Seminario de línea fina de EFA Tattoo en Barcelona: alumnos practicando durante la formación"
          loading="lazy"
          decoding="async"
          className="mono aspect-[4/3] w-full object-cover md:aspect-[21/9]"
        />
        <div className="wrap py-16 md:py-24">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <h2 className="headline md:col-span-7">{t("academy.featuresTitle")}</h2>
            <p className="copy md:col-span-5 md:self-end">{t("academy.featuresDesc")}</p>
          </div>
          <dl className="mt-16 grid gap-x-8 gap-y-10 md:mt-24 md:grid-cols-2">
            {featureItems.map((item) => (
              <div key={item.title}>
                <dt className="title">{item.title}</dt>
                <dd className="copy mt-2 !max-w-[46ch]">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-fog wrap py-[var(--section)]">
        <h2 className="headline max-w-[18ch]">{t("academy.structureTitle")}</h2>
        <p className="lede mt-6 max-w-[44ch]">{t("academy.structureDesc")}</p>
        {[
          { key: "day1", items: day1Items, image: ACADEMY_STORY_IMAGES.technique },
          { key: "day2", items: day2Items, image: ACADEMY_STORY_IMAGES.livePractice },
        ].map(({ key, items, image }) => (
          <article key={key} className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:gap-8">
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className="mono aspect-[4/5] w-full object-cover md:col-span-5"
            />
            <div className="flex flex-col justify-between gap-8 md:col-span-7">
              <div>
                <h3 className="headline">{t(`academy.${key}Label`)}</h3>
                <p className="lede mt-3">{t(`academy.${key}Title`)}</p>
              </div>
              <div>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item} className="copy">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="title mt-9 max-w-[24ch]">{t(`academy.${key}Quote`)}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="on-paper wrap py-[var(--section)]">
        <h2 className="display">{t("academy.profileTitle")}</h2>
        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
          <img
            src={ACADEMY_STORY_IMAGES.precision}
            alt="Tatuaje fine line en práctica"
            loading="lazy"
            decoding="async"
            className="mono aspect-[4/5] w-full object-cover md:sticky md:top-[calc(var(--header-h)+1.5rem)] md:col-span-4 md:self-start"
          />
          <div className="md:col-span-7 md:col-start-6">
            <p className="lede max-w-[40ch]">{t("academy.profileDesc")}</p>
            <ul className="mt-10 space-y-4">
              {studentProfileItems.map((item) => (
                <li key={item} className="copy">
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="title mt-14">{t("academy.profileNote")}</h3>
            <p className="copy mt-3">{t("academy.profileNoteText")}</p>
          </div>
        </div>
      </section>

      <section id="academy-contact" className="on-ink wrap grid gap-12 py-[var(--section)] lg:grid-cols-12 lg:gap-8">
        <h2 className="headline lg:col-span-5">{t("academy.contactTitle")}</h2>
        <div className="lg:col-span-7">
          <AcademyForm />
        </div>
      </section>

      <section className="on-coal overflow-hidden py-[var(--section)]">
        <h2 className="headline wrap">{t("academy.galleryTitle")}</h2>
        <VideoStrip label={t("academy.galleryTitle")} videos={videos} />
      </section>

      <LocationSection />
      <FaqList title={t("academy.faqTitle")} items={faqs} />
      <FooterStrip />
    </>
  );
}
