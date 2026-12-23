import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HOME } from "@/content/home";
import { useLang } from "@/i18n";

const EASE_SMOOTH = [0.25, 0.46, 0.45, 0.94] as const;

export default function HeroSection() {
  const { t } = useTranslation();
  const copy = HOME[useLang()];

  return (
    <section
      className="relative w-full h-screen overflow-hidden bg-[#141210]"
      aria-label={t("hero.ariaLabel")}
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: EASE_SMOOTH }}
        className="absolute inset-0"
      >
        <img
          src="/img/img_1.webp"
          alt="Estudio de tatuaje EFA Tattoo en Barcelona, especializado en fine line y microrealismo"
          fetchPriority="high"
          className="h-full w-full object-cover object-[58%_68%] md:object-[center_68%] brightness-[0.42] contrast-[1.08] grayscale-[0.42] saturate-[0.35]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.03)_24%,rgba(20,18,16,0.34)_58%,rgba(20,18,16,0.7)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,18,16,0.7)_0%,rgba(20,18,16,0.18)_42%,rgba(20,18,16,0.44)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_42%,rgba(255,255,255,0.06)_0%,transparent_72%)] mix-blend-screen" />
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_25%_40%,rgba(201,185,154,0.04)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_78%_55%,rgba(201,185,154,0.025)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_38%_55%_at_50%_50%,rgba(20,18,16,0.76)_0%,rgba(20,18,16,0.26)_55%,transparent_80%)]" />

      <div className="absolute inset-x-0 top-[30%] h-px bg-white/[0.04]" />
      <div className="absolute inset-x-0 bottom-[25%] h-px bg-white/[0.04]" />
      <div className="absolute inset-y-0 left-[8%] w-px bg-white/[0.03]" />
      <div className="absolute inset-y-0 right-[8%] w-px bg-white/[0.03]" />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-[4vw]">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="text-center font-light text-white"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <span
            className="block select-none uppercase leading-none tracking-[0.2em]"
            style={{ fontSize: "clamp(3rem, 9vw, 8.5rem)" }}
          >
            EFA Tattoo
          </span>{" "}
          <span className="mx-auto mt-6 block max-w-[24ch] text-xl leading-snug tracking-[0.04em] text-white/85 sm:max-w-none md:text-2xl">
            {copy.heroLine}
          </span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          style={{ originX: 0.5 }}
          className="mt-7 mb-4 h-px w-48 bg-[#c9b99a]"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 w-full max-w-[480px] px-6"
        >
          <Link
            to="/tattoo"
            className="group relative flex items-center justify-center overflow-hidden border border-[#c9b99a] bg-[#c9b99a] py-4 transition-all duration-500 hover:bg-transparent w-full"
          >
            <span className="relative z-10 pl-[0.45em] text-label uppercase tracking-[0.45em] text-[#141210] transition-colors duration-300 group-hover:text-[#c9b99a]">
              {copy.bookCta}
            </span>
          </Link>

          <Link
            to="/academy"
            className="group relative flex items-center justify-center overflow-hidden border border-white/20 bg-transparent py-4 transition-all duration-500 hover:border-[#c9b99a]/50 w-full"
          >
            <div className="absolute inset-0 translate-y-[101%] bg-white/5 transition-transform duration-500 group-hover:translate-y-0" />
            <span className="relative z-10 pl-[0.45em] text-label uppercase tracking-[0.45em] text-white/80 transition-colors duration-300 group-hover:text-[#c9b99a]">
              {copy.academyCta}
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
