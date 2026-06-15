import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { site, waLink } from "../../data/site.js";
import { EASE } from "../../lib/motion.js";
import Tilt3D from "../ui/Tilt3D.jsx";

const srcSetFor = (url) =>
  [600, 1000, 1400]
    .map((w) => `${url.replace(/w=\d+/, `w=${w}`)} ${w}w`)
    .join(", ");

/** Corner tick that draws in on hover. */
function Tick({ position }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute size-5 border-gold opacity-0 transition-all duration-500 group-hover:opacity-100 ${position}`}
    />
  );
}

export function specLine(p) {
  return [
    p.beds != null && `${p.beds} Beds`,
    p.baths != null && `${p.baths} Baths`,
    p.size,
  ].filter(Boolean);
}

export default function PropertyCard({ property }) {
  const p = property;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="group flex flex-col"
    >
      {/* Image */}
      <Tilt3D
        max={6}
        scale={1.01}
        className="relative aspect-[4/3] overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_36px_72px_-32px_rgba(11,18,32,0.45)]"
      >
        <div data-cursor="view" className="absolute inset-0">
          <img
            src={p.image}
            srcSet={srcSetFor(p.image)}
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            alt={p.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/55 via-transparent to-ink-deep/10" />

          <Tick position="top-3 left-3 border-t border-l translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
          <Tick position="top-3 right-3 border-t border-r -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
          <Tick position="bottom-3 left-3 border-b border-l translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
          <Tick position="bottom-3 right-3 border-b border-r -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />

          <span className="absolute top-4 left-4 bg-ivory/90 px-3.5 py-1.5 text-[9px] font-medium tracking-[0.3em] text-ink uppercase backdrop-blur-sm">
            {p.badge}
          </span>
          <p className="absolute bottom-4 left-4 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-ivory/90 uppercase">
            <MapPin className="size-3.5 text-gold" aria-hidden="true" />
            {p.area} · {p.city}
          </p>
        </div>
      </Tilt3D>

      {/* Body */}
      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase">
            {p.type}
          </p>
          <p className="text-[9px] font-medium tracking-[0.25em] text-stone/70 uppercase">
            Guide price
          </p>
        </div>
        <div className="mt-2 flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.45rem] leading-snug text-ink">
            {p.title}
            <span className="mt-2 block h-px w-12 origin-left bg-gold transition-transform duration-500 group-hover:scale-x-[2.2]" />
          </h3>
          <p className="font-display text-[1.3rem] whitespace-nowrap text-ink tabular-nums">
            {p.price}
          </p>
        </div>

        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ink/8 pt-4 text-[11px] font-medium tracking-[0.22em] text-stone uppercase">
          {specLine(p).map((s, i) => (
            <span key={s} className="flex items-center gap-3">
              {i !== 0 && <span aria-hidden="true" className="size-1 rotate-45 bg-gold-deep/50" />}
              {s}
            </span>
          ))}
        </p>

        {/* Actions */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <a
            href={waLink(
              `Hello Aurelia — I'd like to schedule a private viewing of ${p.title}, ${p.area}, ${p.city} (${p.price}).`
            )}
            target="_blank"
            rel="noreferrer"
            className="group/cta flex items-center gap-2.5 text-[11px] font-medium tracking-[0.24em] text-gold-deep uppercase transition-colors duration-300 hover:text-ink"
          >
            Schedule Viewing
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={site.phoneHref}
            aria-label={`Call an advisor about ${p.title}`}
            className="grid size-11 shrink-0 place-items-center border border-ink/15 text-ink transition-all duration-300 hover:border-gold-deep hover:bg-gold-deep hover:text-ivory"
          >
            <Phone className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
