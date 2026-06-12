import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom cursor accent — a champagne ring trailing the OS cursor.
 * Grows over interactive elements; morphs into a "VIEW" pill over
 * elements marked data-cursor="view". Desktop pointers only.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState("default");

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 1200, damping: 60 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 60 });

  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      const tagged = e.target.closest?.("[data-cursor]");
      if (tagged) {
        setVariant(tagged.dataset.cursor);
      } else if (e.target.closest?.("a, button, select, input, textarea, label")) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    };
    const leave = () => {
      x.set(-200);
      y.set(-200);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const isView = variant === "view";

  return (
    <>
      {/* Trailing ring / view pill */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed top-0 left-0 z-[95]"
      >
        <motion.div
          animate={{
            width: isView ? 84 : variant === "link" ? 52 : 34,
            height: isView ? 84 : variant === "link" ? 52 : 34,
            opacity: isView ? 1 : variant === "link" ? 0.9 : 0.55,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${
            isView
              ? "border-gold/70 bg-ink-deep/85 backdrop-blur-sm"
              : "border-gold/80"
          }`}
        >
          {isView && (
            <span className="text-[9px] font-medium tracking-[0.34em] text-gold-bright uppercase">
              View
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Precise dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed top-0 left-0 z-[95]"
      >
        <div
          className={`size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold transition-opacity duration-200 ${
            isView ? "opacity-0" : "opacity-90"
          }`}
        />
      </motion.div>
    </>
  );
}
