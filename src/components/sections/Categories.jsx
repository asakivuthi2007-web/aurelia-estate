import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../../data/categories.js";
import { EXPO } from "../../lib/motion.js";
import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeader, { Accent } from "../ui/SectionHeader.jsx";

function CardInner({ c, expanded }) {
  return (
    <>
      <img
        src={c.image}
        alt={c.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/30 to-ink-deep/10 transition-opacity duration-500" />
      <div className="absolute inset-0 border border-white/12 transition-colors duration-500 group-hover:border-gold/50" />

      <span
        className={`absolute top-5 right-5 grid size-11 place-items-center border text-ivory transition-all duration-500 ${
          expanded
            ? "border-gold bg-gold text-ink-deep opacity-100"
            : "border-white/25 opacity-0 group-hover:opacity-100"
        }`}
      >
        <ArrowUpRight className="size-5" aria-hidden="true" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
        <p
          className={`text-[10px] font-medium tracking-[0.3em] text-gold-bright uppercase transition-all duration-500 ${
            expanded ? "translate-y-0 opacity-100" : "lg:translate-y-2 lg:opacity-0"
          }`}
        >
          {c.count}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-tight whitespace-nowrap text-ivory">
          {c.label}
        </h3>
        <span
          className={`mt-3 block h-px origin-left bg-gold transition-all duration-700 ${
            expanded ? "w-20" : "w-10"
          }`}
        />
      </div>
    </>
  );
}

export default function Categories({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="categories" className="scroll-mt-20 bg-ivory pb-28 lg:pb-40">
      <Container>
        <SectionHeader
          index="03"
          align="center"
          eyebrow="Collections"
          title={
            <>
              Browse by <Accent>character</Accent>
            </>
          }
          description="Four distinct portfolios, one standard of excellence. Select a collection to explore its current residences."
        />

        {/* Desktop: cinematic hover-expanding strip */}
        <div
          className="mt-16 hidden h-[520px] gap-3 lg:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {categories.map((c, i) => (
            <motion.button
              key={c.label}
              type="button"
              data-cursor="view"
              onClick={() => onSelect(c.filter)}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              aria-label={`Explore ${c.label}`}
              animate={{
                flexGrow: hovered === i ? 2.4 : hovered === null ? 1 : 0.72,
              }}
              transition={{ duration: 0.75, ease: EXPO }}
              style={{ flexBasis: 0 }}
              className="group relative min-w-0 cursor-pointer overflow-hidden text-left"
            >
              <CardInner c={c} expanded={hovered === i} />
            </motion.button>
          ))}
        </div>

        {/* Mobile / tablet: stacked cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:hidden">
          {categories.map((c, i) => (
            <Reveal key={c.label} delay={0.07 * i}>
              <button
                type="button"
                onClick={() => onSelect(c.filter)}
                aria-label={`Explore ${c.label}`}
                className="group relative block aspect-[16/11] w-full cursor-pointer overflow-hidden text-left"
              >
                <CardInner c={c} expanded />
              </button>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
