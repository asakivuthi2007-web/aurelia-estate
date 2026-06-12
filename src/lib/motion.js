/** Shared motion language — one rhythm across the whole site. */

export const EASE = [0.22, 1, 0.36, 1];

/** Sharper expo-out — used for masks, curtains and large reveals. */
export const EXPO = [0.16, 1, 0.3, 1];

/** Spreadable props for a fade-up reveal on scroll. */
export const fadeUp = (delay = 0, y = 26) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.9, ease: EASE, delay },
});

/**
 * Smooth-scroll to a section id.
 * Routes through Lenis when active, honours prefers-reduced-motion.
 */
export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.__lenis && !reduce) {
    window.__lenis.start();
    window.__lenis.scrollTo(el, { offset: -72, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  const hash = `#${id}`;
  if (window.location.hash !== hash) history.pushState(null, "", hash);
};
