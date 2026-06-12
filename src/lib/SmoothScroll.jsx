import { useEffect } from "react";
import Lenis from "lenis";

const NAV_OFFSET = -72;

/**
 * Inertia scrolling via Lenis. Renders nothing.
 * Skipped entirely under prefers-reduced-motion (native smooth scroll +
 * scroll-mt utilities take over).
 *
 * Anchor handling:
 *  - clicks on a[href^="#"] scroll through Lenis with the navbar offset
 *  - the URL hash is pushed to history, so every section is deep-linkable
 *  - back/forward (popstate) re-scrolls to the hash in the URL
 *  - landing on /#section scrolls there immediately, beneath the intro
 *  - scrolled-to sections receive focus for keyboard / screen-reader users
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;

    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });

    const scrollToHash = (hash, { immediate = false, focus = false } = {}) => {
      if (!hash || hash.length < 2) return false;
      let el = null;
      try {
        el = document.querySelector(hash);
      } catch {
        return false;
      }
      if (!el) return false;
      lenis.start(); // re-arm if a menu/modal paused scrolling
      lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.4, immediate });
      if (focus) {
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
      return true;
    };

    const onClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!scrollToHash(hash, { focus: true })) return;
      e.preventDefault();
      if (window.location.hash !== hash) history.pushState(null, "", hash);
    };

    const onPopState = () => scrollToHash(window.location.hash || "#top");

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);

    // Deep link: land on the requested section while the intro plays.
    const initial = setTimeout(
      () => scrollToHash(window.location.hash, { immediate: true }),
      350
    );

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(initial);
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return null;
}
