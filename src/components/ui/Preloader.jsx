import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { EXPO } from "../../lib/motion.js";

/**
 * Cinematic intro: monogram draw + counter, then a curtain lift.
 * Plays once per session; skipped under prefers-reduced-motion.
 * Calls onDone() the moment the curtain starts lifting so the hero
 * choreography begins underneath it.
 */
export default function Preloader({ onDone }) {
  const reduce = useReducedMotion();
  const skip = reduce || sessionStorage.getItem("aurelia-intro");
  const [phase, setPhase] = useState(skip ? "gone" : "loading");
  const [count, setCount] = useState(0);
  const finished = useRef(false);

  useEffect(() => {
    if (skip) {
      onDone();
      return;
    }
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      sessionStorage.setItem("aurelia-intro", "1");
      onDone();
      setPhase("exit");
    };
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: finish,
    });
    // Safety net: rAF can stall in background tabs — never block the page.
    const fallback = setTimeout(() => {
      setCount(100);
      finish();
    }, 4500);
    return () => {
      clearTimeout(fallback);
      controls.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  return (
    <motion.div
      animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.95, ease: EXPO, delay: 0.1 }}
      onAnimationComplete={() => phase === "exit" && setPhase("gone")}
      className="fixed inset-0 z-[100] grid place-items-center bg-ink-deep"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.05]" />

      <div className="flex flex-col items-center">
        <svg viewBox="0 0 64 64" className="size-14">
          <motion.path
            d="M32 6 L58 32 L32 58 L6 32 Z"
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: EXPO, delay: 0.1 }}
          />
        </svg>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EXPO, delay: 0.45 }}
          className="mt-6 font-display text-xl tracking-[0.5em] text-ivory"
        >
          AURELIA
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-2 text-[9px] font-medium tracking-[0.45em] text-gold uppercase"
        >
          Private Estates
        </motion.p>
      </div>

      <p className="absolute right-8 bottom-7 font-display text-sm tracking-[0.2em] text-gold/80 tabular-nums sm:right-12 sm:bottom-10">
        {String(count).padStart(3, "0")}
      </p>
      <span className="absolute bottom-0 left-0 h-px bg-gold/60 transition-none" style={{ width: `${count}%` }} />
    </motion.div>
  );
}
