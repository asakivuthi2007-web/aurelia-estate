import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Image with a gentle scroll parallax inside a clipping frame. */
export default function ParallaxImg({
  src,
  alt,
  speed = 0.1,
  className = "",
  imgClassName = "",
  ...imgProps
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-speed * 100}%`, `${speed * 100}%`]
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={reduce ? {} : { y, scale: 1 + speed * 2.2 }}
        className={`h-full w-full object-cover ${imgClassName}`}
        {...imgProps}
      />
    </div>
  );
}
