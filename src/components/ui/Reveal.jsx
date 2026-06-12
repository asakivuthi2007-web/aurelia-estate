import { motion } from "framer-motion";
import { EASE } from "../../lib/motion.js";

/** Fade-up scroll reveal wrapper. */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
  ...rest
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
