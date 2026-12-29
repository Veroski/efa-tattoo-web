interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Foto de fondo a sangre; decorativa, así que va sin texto alternativo. */
  image?: string;
  position?: string;
  /** Para páginas de solo texto. */
  compact?: boolean;
}

export default function PageHeader({ title, subtitle, image, position = "center", compact = false }: PageHeaderProps) {
  return (
    <section
      className={`on-ink relative flex flex-col justify-end overflow-hidden pb-8 pt-32 md:pb-10 ${
        compact ? "md:pt-44" : "min-h-[min(74svh,46rem)]"
      }`}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover [animation:hero-focus_1400ms_var(--ease-out)_both]"
            style={{ objectPosition: position }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_12_13/0.5)_0%,rgb(12_12_13/0.1)_34%,rgb(12_12_13/0.86)_100%)]" />
        </>
      )}
      <div className="wrap relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <h1 className={compact ? "headline" : "display"}>{title}</h1>
        {subtitle && <p className="lede max-w-[26ch] md:pb-2 md:text-right">{subtitle}</p>}
      </div>
    </section>
  );
}
