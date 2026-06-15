import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Pointer-driven 3D tilt — the child rotates in perspective toward the
 * cursor, with an optional champagne glare that tracks the pointer.
 * Interaction-driven only (no idle animation), so it never causes motion
 * sickness or perpetual rAF. Disabled on touch / coarse pointers and under
 * prefers-reduced-motion, where it renders a plain wrapper.
 */
export default function Tilt3D({
  children,
  max = 7,
  scale = 1.015,
  glare = true,
  className = "",
}) {
  const ref = useRef(null);
  const [enabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Normalised pointer position within the element (0–1)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const glareOpacity = useMotionValue(0);
  const spring = { stiffness: 220, damping: 22, mass: 0.5 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(221,195,148,0.18), transparent 55%)`
  );

  if (!enabled) return <div className={className}>{children}</div>;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => glareOpacity.set(1)}
      onPointerLeave={reset}
      style={{ perspective: 1100 }}
      className={className}
      whileHover={{ scale }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full"
      >
        {children}
        {glare && (
          <motion.span
            aria-hidden="true"
            style={{ background: glareBg, opacity: glareOpacity }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
