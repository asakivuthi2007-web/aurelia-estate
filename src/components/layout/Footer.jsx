import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { EXPO } from "../../lib/motion.js";
import { nav, site, waLink } from "../../data/site.js";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";
import Magnetic from "../ui/Magnetic.jsx";
import Reveal from "../ui/Reveal.jsx";

const SOCIAL_ICONS = {
  Instagram: Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Facebook: Facebook,
};

const LEGAL = {
  privacy: {
    title: "Privacy Notice",
    body: [
      "Aurelia Estates DMCC processes personal data solely to provide private real estate advisory services: responding to enquiries, arranging viewings, preparing valuations and meeting our regulatory obligations.",
      "Your details are never sold, listed publicly or shared with third parties beyond what a transaction strictly requires. Enquiries are held on encrypted systems accessible only to senior advisors, and are deleted on request.",
      "You may request a copy, correction or erasure of your data at any time by writing to enquiries@aurelia-estates.com. This demonstration notice should be replaced with counsel-approved policy text before production use.",
    ],
  },
  terms: {
    title: "Terms of Business",
    body: [
      "Engagements are accepted by written mandate only. Valuations are professional opinions prepared on the information available at the date of issue and do not constitute a survey or guarantee of sale price.",
      "Sales mandates operate on a success-fee basis agreed in advance; no fee is payable unless contracts complete. Off-market listings are shared under reciprocal confidentiality.",
      "All content on this site is illustrative. These demonstration terms should be replaced with counsel-approved text before production use.",
    ],
  },
};

function LegalModal({ docKey, onClose }) {
  const doc = LEGAL[docKey];
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto px-5 py-10"
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-ink-deep/80 backdrop-blur-sm"
        tabIndex={-1}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={doc.title}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.45, ease: EXPO }}
        className="relative max-h-[80vh] w-full max-w-xl overflow-y-auto border border-white/12 bg-ink p-8 shadow-[0_48px_120px_-32px_rgba(0,0,0,0.8)] sm:p-10"
      >
        <span aria-hidden="true" className="absolute top-0 left-0 size-6 border-t border-l border-gold/60" />
        <span aria-hidden="true" className="absolute right-0 bottom-0 size-6 border-r border-b border-gold/60" />
        <div className="flex items-start justify-between gap-6">
          <h3 className="font-display text-2xl text-ivory">{doc.title}</h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-10 shrink-0 cursor-pointer place-items-center border border-white/20 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {doc.body.map((p) => (
            <p key={p.slice(0, 24)} className="text-[15px] leading-relaxed font-light text-mist">
              {p}
            </p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setDone(true);
  };

  if (done) {
    return (
      <p className="flex items-center gap-2.5 border border-gold/40 px-4 py-3.5 text-sm font-light text-gold-bright">
        <Check className="size-4 shrink-0" aria-hidden="true" />
        You're on the list. Expect only the exceptional.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex border border-white/15 transition-colors duration-300 focus-within:border-gold/60">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        autoComplete="email"
        className="min-h-12 w-full bg-transparent px-4 text-sm font-light text-ivory placeholder:text-mist/50 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe to private listings"
        className="grid w-14 shrink-0 cursor-pointer place-items-center bg-gold text-ink-deep transition-colors duration-300 hover:bg-gold-bright"
      >
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export default function Footer() {
  const [legalDoc, setLegalDoc] = useState(null);

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden bg-ink-deep">
      <div className="h-px hairline-gold" />

      {/* Closing statement */}
      <Container className="pt-24 lg:pt-32">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/8 pb-20 lg:flex-row lg:items-end lg:pb-24">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
              One Conversation Away
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[1.08] text-ivory md:text-[3.4rem]">
              Begin the{" "}
              <em className="font-accent text-[1.07em] text-gold-bright italic">
                conversation.
              </em>
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed font-light text-mist">
              Whether acquiring, selling or simply curious about value — a
              senior advisor is available within one business hour.
            </p>
          </div>
          <Magnetic strength={0.22}>
            <Button href="#valuation">Book a Private Consultation</Button>
          </Magnetic>
        </div>
      </Container>

      <Container className="pt-16 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr_1fr_1fr]">
          {/* Brand */}
          <Reveal>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid size-9 place-items-center border border-gold/60">
                <span className="size-3 rotate-45 border border-gold" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg tracking-[0.3em] text-ivory">AURELIA</span>
                <span className="mt-1 text-[9px] font-medium tracking-[0.42em] text-gold uppercase">
                  Private Estates
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed font-light text-mist">
              A private real estate house advising the world's most discerning
              clients on the acquisition and sale of exceptional property —
              quietly, precisely, since {site.est}.
            </p>
            <div className="mt-7 flex gap-3">
              {site.social.map(({ label, href }) => {
                const Icon = SOCIAL_ICONS[label];
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${site.name} on ${label}`}
                    className="grid size-11 place-items-center border border-white/15 text-mist transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Explore */}
          <Reveal delay={0.08}>
            <h3 className="text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
              Explore
            </h3>
            <ul className="mt-6 space-y-3.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[15px] font-light text-mist transition-colors duration-300 hover:text-gold-bright"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Offices */}
          <Reveal delay={0.16}>
            <h3 className="text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
              Offices
            </h3>
            <ul className="mt-6 space-y-5">
              {site.offices.map((o) => (
                <li key={o.city} className="flex gap-3">
                  <MapPin className="mt-1 size-4 shrink-0 text-gold/70" aria-hidden="true" />
                  <div>
                    <p className="font-display text-[15px] text-ivory">{o.city}</p>
                    <p className="mt-0.5 text-sm font-light text-mist">{o.address}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact + newsletter */}
          <Reveal delay={0.24}>
            <h3 className="text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
              Contact
            </h3>
            <ul className="mt-6 space-y-3.5 text-[15px] font-light">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 text-mist transition-colors duration-300 hover:text-gold-bright"
                >
                  <Phone className="size-4 text-gold/70" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-mist transition-colors duration-300 hover:text-gold-bright"
                >
                  <Mail className="size-4 text-gold/70" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-8 text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
              Private listings, monthly
            </p>
            <div className="mt-4">
              <Newsletter />
            </div>
          </Reveal>
        </div>

        {/* Watermark wordmark */}
        <p
          aria-hidden="true"
          className="pointer-events-none mt-20 text-center font-display text-[17vw] leading-[0.8] tracking-[0.08em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgba(197,165,114,0.10)]"
        >
          AURELIA
        </p>

        {/* Legal bar */}
        <div className="mt-2 flex flex-col items-center justify-between gap-5 border-t border-white/8 pt-8 md:flex-row">
          <p className="text-xs font-light tracking-wide text-mist/60">
            © 2026 Aurelia Estates DMCC · RERA ORN 1182 · All rights reserved
          </p>
          <div className="flex items-center gap-6 text-xs font-light text-mist/60">
            <a href={waLink("Hello Aurelia — I'd like to make an enquiry.")} target="_blank" rel="noreferrer" className="transition-colors duration-300 hover:text-gold-bright">
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setLegalDoc("privacy")}
              className="cursor-pointer transition-colors duration-300 hover:text-gold-bright"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc("terms")}
              className="cursor-pointer transition-colors duration-300 hover:text-gold-bright"
            >
              Terms
            </button>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-10 place-items-center border border-white/15 text-mist transition-all duration-300 hover:border-gold hover:text-gold"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {legalDoc && (
          <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
        )}
      </AnimatePresence>
    </footer>
  );
}
