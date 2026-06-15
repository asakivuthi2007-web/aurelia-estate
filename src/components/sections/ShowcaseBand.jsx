import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MoveDownRight } from "lucide-react";
import Button from "../ui/Button.jsx";
import Magnetic from "../ui/Magnetic.jsx";
import MaskLines from "../ui/MaskText.jsx";

/**
 * Full-bleed cinematic interstitial with four depth planes that move at
 * different rates on scroll — background, statement, glass panel and a
 * floating caption — for a layered "step inside" feel.
 * Scroll-driven only (no scroll-jacking); all parallax collapses to a flat
 * static layout under prefers-reduced-motion.
 */
export default function ShowcaseBand() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Each plane drifts a different distance → parallax depth
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["38%", "-38%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["70%", "-55%"]);
  const captionY = useTransform(scrollYProgress, [0, 1], ["120%", "-90%"]);
  const veil = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.55, 0.8]);

  const s = (mv, fallback) => (reduce ? fallback : mv);

  return (
    <section
      ref={ref}
      aria-label="Aurelia in numbers"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink-deep"
    >
      {/* Plane 1 — background image */}
      <motion.div
        style={{ y: s(bgY, 0), scale: s(bgScale, 1.08) }}
        className="absolute inset-[-14%_0]"
      >
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2100&q=80"
          alt="Floor-to-ceiling windows of a penthouse overlooking a city skyline at dusk"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div
        style={{ opacity: s(veil, 0.72) }}
        className="absolute inset-0 bg-ink-deep"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep via-ink-deep/40 to-transparent" />
      <div className="absolute inset-0 bg-noise opacity-[0.05]" aria-hidden="true" />

      {/* Plane 2 — oversized statement */}
      <motion.div
        style={{ y: s(titleY, 0) }}
        className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12"
      >
        <p className="flex items-center gap-3.5 text-[11px] font-medium tracking-[0.35em] text-gold-bright uppercase">
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
          A Different Kind of Address
        </p>
        <h2 className="mt-7 max-w-4xl font-display text-[2.6rem] leading-[1.04] text-ivory sm:text-6xl lg:text-[5rem]">
          <MaskLines
            lines={["Not listed.", <em key="i" className="font-accent text-[1.07em] text-gold-bright italic">Discovered.</em>]}
          />
        </h2>
        <p className="mt-7 max-w-md text-lg leading-relaxed font-light text-mist">
          The finest residences are never advertised. They pass quietly between
          those who already know — and the house that connects them.
        </p>
        <div className="mt-9">
          <Magnetic strength={0.2}>
            <Button href="#valuation">
              Enter the Private Portfolio
              <MoveDownRight className="size-4" aria-hidden="true" />
            </Button>
          </Magnetic>
        </div>
      </motion.div>

      {/* Plane 3 — floating glass stat panel */}
      <motion.div
        style={{ y: s(panelY, 0) }}
        className="pointer-events-none absolute right-5 bottom-[14%] hidden w-72 border border-white/15 bg-white/[0.06] p-7 backdrop-blur-xl lg:block xl:right-12"
      >
        <span aria-hidden="true" className="absolute -top-px -left-px size-6 border-t border-l border-gold/70" />
        <p className="font-display text-[3.2rem] leading-none text-ivory">60%</p>
        <p className="mt-3 text-[11px] font-medium tracking-[0.22em] text-gold-bright uppercase">
          Of our sales are off-market
        </p>
        <div className="mt-5 h-px w-full bg-white/12" />
        <p className="mt-5 text-sm leading-relaxed font-light text-mist">
          Residences placed before they ever reach a portal or a press release.
        </p>
      </motion.div>

      {/* Plane 4 — drifting side caption */}
      <motion.p
        style={{ y: s(captionY, 0) }}
        aria-hidden="true"
        className="absolute top-1/2 right-6 hidden text-[10px] font-medium tracking-[0.5em] text-ivory/40 uppercase [writing-mode:vertical-rl] xl:block"
      >
        Dubai · London · New York
      </motion.p>
    </section>
  );
}
