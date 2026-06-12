import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { properties, propertyTypes } from "../../data/properties.js";
import { site, waLink } from "../../data/site.js";
import { EASE } from "../../lib/motion.js";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";
import Magnetic from "../ui/Magnetic.jsx";
import ParallaxImg from "../ui/ParallaxImg.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeader, { Accent } from "../ui/SectionHeader.jsx";
import PropertyCard, { specLine } from "./PropertyCard.jsx";

const typeCounts = properties.reduce((acc, p) => {
  acc[p.type] = (acc[p.type] || 0) + 1;
  return acc;
}, {});

/** Editorial spotlight — the lead listing, full-width, image + ink panel. */
function Spotlight({ p }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="grid overflow-hidden lg:grid-cols-[1.45fr_1fr]"
    >
      <div data-cursor="view" className="relative">
        <ParallaxImg
          src={p.image.replace(/w=\d+/, "w=1600")}
          alt={p.alt}
          speed={0.08}
          className="aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          imgClassName=""
          loading="lazy"
          decoding="async"
        />
        <span className="absolute top-5 left-5 bg-ivory/90 px-4 py-2 text-[9px] font-medium tracking-[0.3em] text-ink uppercase backdrop-blur-sm">
          Featured · {p.badge}
        </span>
      </div>

      <div className="relative flex flex-col bg-ink-deep p-8 sm:p-10 lg:p-12">
        <span aria-hidden="true" className="absolute top-4 right-4 size-6 border-t border-r border-gold/40" />
        <span aria-hidden="true" className="absolute bottom-4 left-4 size-6 border-b border-l border-gold/40" />

        <p className="text-[10px] font-medium tracking-[0.32em] text-gold-bright uppercase">
          {p.type} · {p.area} · {p.city}
        </p>
        <h3 className="mt-4 font-display text-3xl leading-tight text-ivory md:text-[2.4rem]">
          {p.title}
        </h3>
        <p className="mt-5 max-w-md text-[15.5px] leading-relaxed font-light text-mist">
          {p.blurb}
        </p>

        <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-white/10 py-5 text-[11px] font-medium tracking-[0.24em] text-mist uppercase">
          {specLine(p).map((s, i) => (
            <span key={s} className="flex items-center gap-3">
              {i !== 0 && <span aria-hidden="true" className="size-1 rotate-45 bg-gold/60" />}
              {s}
            </span>
          ))}
        </p>

        <div className="mt-7 flex items-end justify-between gap-6">
          <div>
            <p className="text-[9px] font-medium tracking-[0.28em] text-mist/70 uppercase">
              Guide price
            </p>
            <p className="mt-1.5 font-display text-[2rem] text-gold-bright tabular-nums">
              {p.price}
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap gap-4 lg:mt-auto lg:pt-9">
          <Magnetic strength={0.18}>
            <Button
              href={waLink(
                `Hello Aurelia — I'd like to schedule a private viewing of ${p.title}, ${p.area}, ${p.city} (${p.price}).`
              )}
              target="_blank"
              rel="noreferrer"
            >
              Schedule Viewing
            </Button>
          </Magnetic>
          <Button href={site.phoneHref} variant="outline-light">
            Speak to an Advisor
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

function EmptyState({ onClear }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="col-span-full border border-ink/10 bg-paper px-8 py-16 text-center"
    >
      <p className="font-display text-2xl text-ink">
        Nothing publicly listed — <em className="font-accent italic text-gold-deep">yet.</em>
      </p>
      <p className="mx-auto mt-3 max-w-md text-[15px] font-light text-stone">
        Up to 60% of Aurelia sales complete off-market and never appear here.
        Tell us what you seek and we will open the private portfolio.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
        <Button href="#valuation">Enquire Privately</Button>
        <button
          type="button"
          onClick={onClear}
          className="cursor-pointer text-[11px] font-medium tracking-[0.24em] text-stone uppercase underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline"
        >
          Clear filters
        </button>
      </div>
    </motion.div>
  );
}

export default function FeaturedProperties({ filter, setFilter }) {
  const visible = properties.filter(
    (p) =>
      (filter.type === "All" || p.type === filter.type) &&
      (filter.location === "All" || p.city === filter.location)
  );

  const isAll = filter.type === "All" && filter.location === "All";
  const spotlight = isAll ? visible[0] : null;
  const gridItems = isAll ? visible.slice(1) : visible;

  return (
    <section id="properties" className="scroll-mt-20 bg-ivory py-28 lg:py-40">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="01"
            eyebrow="The Collection"
            title={
              <>
                Featured <Accent>residences</Accent>
              </>
            }
            description="A curated portfolio of the most remarkable properties currently entrusted to us — each one vetted, valued and quietly extraordinary."
          />
          <Reveal delay={0.2} className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {propertyTypes.map((t) => {
              const active = filter.type === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter({ location: "All", type: t })}
                  aria-pressed={active}
                  className={`group relative cursor-pointer pb-1.5 text-[11px] font-medium tracking-[0.24em] uppercase transition-colors duration-300 ${
                    active ? "text-ink" : "text-stone hover:text-ink"
                  }`}
                >
                  {t}
                  {t !== "All" && (
                    <sup className="ml-1 text-[9px] text-gold-deep">
                      {typeCounts[t] || 0}
                    </sup>
                  )}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-gold-deep transition-all duration-400 ${
                      active ? "w-full" : "w-0 group-hover:w-1/2"
                    }`}
                  />
                </button>
              );
            })}
          </Reveal>
        </div>

        {filter.location !== "All" && (
          <p className="mt-6 flex items-center gap-2 text-[12px] font-medium tracking-[0.2em] text-gold-deep uppercase">
            Showing · {filter.location}
            <button
              type="button"
              onClick={() => setFilter({ ...filter, location: "All" })}
              aria-label="Clear location filter"
              className="grid size-6 cursor-pointer place-items-center border border-ink/15 text-stone transition-colors duration-300 hover:border-ink/40 hover:text-ink"
            >
              <X className="size-3" aria-hidden="true" />
            </button>
          </p>
        )}

        <div className="mt-14">
          <AnimatePresence mode="wait" initial={false}>
            {spotlight && <Spotlight key={spotlight.id} p={spotlight} />}
          </AnimatePresence>
        </div>

        <motion.div
          layout
          className={`grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3 ${spotlight ? "mt-12" : "mt-0"}`}
        >
          <AnimatePresence mode="popLayout">
            {visible.length > 0 ? (
              gridItems.map((p) => <PropertyCard key={p.id} property={p} />)
            ) : (
              <EmptyState
                key="empty"
                onClear={() => setFilter({ location: "All", type: "All" })}
              />
            )}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-16 text-center">
          <Magnetic strength={0.18}>
            <Button href="#valuation" variant="outline-dark">
              Request the Full Private Portfolio
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Magnetic>
        </Reveal>
      </Container>
    </section>
  );
}
