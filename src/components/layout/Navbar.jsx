import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "../../data/site.js";
import { EASE, EXPO } from "../../lib/motion.js";
import Button from "../ui/Button.jsx";
import Magnetic from "../ui/Magnetic.jsx";

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="Aurelia Estates — back to top">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center border border-gold/60 transition-colors duration-300 group-hover:border-gold"
      >
        <span className="size-3 rotate-45 border border-gold bg-transparent transition-all duration-500 group-hover:rotate-[225deg] group-hover:bg-gold" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg tracking-[0.3em] text-ivory">
          AURELIA
        </span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.42em] text-gold uppercase">
          Private Estates
        </span>
      </span>
    </a>
  );
}

export default function Navbar({ introDone }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 32);
    setHidden(v > lastY.current && v > 420 && !open);
    lastY.current = v;
  });

  // Freeze page scroll (incl. Lenis) while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={
          introDone
            ? { y: hidden ? "-110%" : 0, opacity: 1 }
            : { y: -90, opacity: 0 }
        }
        transition={{ duration: 0.55, ease: EXPO }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,padding] duration-500 ${
          scrolled
            ? "border-b border-white/8 bg-ink-deep/85 py-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 text-[11px] font-medium tracking-[0.24em] text-ivory/80 uppercase transition-colors duration-300 hover:text-ivory"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2.5 text-sm font-light text-ivory/80 transition-colors duration-300 hover:text-gold-bright xl:flex"
            >
              <Phone className="size-4 text-gold" aria-hidden="true" />
              {site.phone}
            </a>
            <Magnetic strength={0.22} className="hidden md:inline-block">
              <Button href="#valuation">Private Consultation</Button>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-11 cursor-pointer place-items-center border border-white/20 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Full-screen mobile menu ─────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EXPO }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink-deep lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.05]" />
            <div className="flex items-center justify-between px-5 py-5 sm:px-8">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 cursor-pointer place-items-center border border-white/20 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col justify-center gap-1 px-8"
            >
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.06 }}
                  className="group flex items-baseline gap-4 border-b border-white/8 py-4"
                >
                  <span className="text-[10px] tracking-[0.3em] text-gold">
                    0{i + 1}
                  </span>
                  <span className="font-display text-3xl text-ivory transition-colors duration-300 group-hover:text-gold-bright">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
              className="space-y-4 px-8 pb-10"
            >
              <Button
                href="#valuation"
                onClick={() => setOpen(false)}
                className="w-full"
              >
                Private Consultation
              </Button>
              <a
                href={site.phoneHref}
                className="flex items-center justify-center gap-2.5 text-sm font-light text-ivory/70"
              >
                <Phone className="size-4 text-gold" aria-hidden="true" />
                {site.phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
