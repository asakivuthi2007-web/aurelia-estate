import { motion } from "framer-motion";
import { EXPO } from "../../lib/motion.js";
import Reveal from "./Reveal.jsx";

export function Eyebrow({ children, index, tone = "light", align = "left", className = "" }) {
  return (
    <span
      className={`flex items-center gap-3.5 text-[11px] font-medium tracking-[0.35em] uppercase ${
        align === "center" ? "justify-center" : ""
      } ${tone === "dark" ? "text-gold-bright" : "text-gold-deep"} ${className}`}
    >
      {index && (
        <span className={`font-display text-[13px] tracking-[0.25em] ${tone === "dark" ? "text-gold/70" : "text-gold-deep/60"}`}>
          {index}
        </span>
      )}
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-current" />
      {children}
      {align !== "center" && (
        <span aria-hidden="true" className="hidden h-px w-16 bg-current opacity-30 sm:block" />
      )}
    </span>
  );
}

/**
 * Section heading block — eyebrow with index numeral, masked display
 * title, supporting copy.
 * tone: "light" = on ivory/paper backgrounds · "dark" = on ink backgrounds
 */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}) {
  const centered = align === "center";
  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <Reveal y={14}>
        <Eyebrow index={index} tone={tone} align={align}>
          {eyebrow}
        </Eyebrow>
      </Reveal>
      <div className="-mb-[0.12em] mt-6 overflow-hidden pb-[0.12em]">
        <motion.h2
          initial={{ y: "112%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.05, ease: EXPO }}
          className={`font-display text-[2.5rem] leading-[1.06] text-balance will-change-transform md:text-[3.3rem] ${
            tone === "dark" ? "text-ivory" : "text-ink"
          }`}
        >
          {title}
        </motion.h2>
      </div>
      {description && (
        <Reveal delay={0.2} y={18}>
          <p
            className={`mt-6 text-[17px] leading-relaxed font-light ${
              tone === "dark" ? "text-mist" : "text-stone"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Italic champagne accent inside display headings. */
export function Accent({ children, tone = "light" }) {
  return (
    <em
      className={`font-accent text-[1.07em] italic ${
        tone === "dark" ? "text-gold-bright" : "text-gold-deep"
      }`}
    >
      {children}
    </em>
  );
}
