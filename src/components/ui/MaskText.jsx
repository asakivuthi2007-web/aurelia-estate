import { motion } from "framer-motion";
import { EXPO } from "../../lib/motion.js";

/**
 * Editorial masked line reveal — each line slides up from a clipped box.
 * Pass `start` (boolean) to drive it programmatically (e.g. after the
 * preloader); omit it to trigger on scroll into view.
 */
export default function MaskLines({
  lines,
  start,
  delay = 0,
  stagger = 0.11,
  className = "",
  lineClassName = "",
}) {
  return (
    <span className={`block ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span
            initial={{ y: "115%" }}
            {...(start === undefined
              ? {
                  whileInView: { y: "0%" },
                  viewport: { once: true, margin: "-60px" },
                }
              : { animate: start ? { y: "0%" } : { y: "115%" } })}
            transition={{ duration: 1.05, ease: EXPO, delay: delay + i * stagger }}
            className={`block will-change-transform ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
