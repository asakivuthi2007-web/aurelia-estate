import { Star } from "lucide-react";
import { testimonials } from "../../data/testimonials.js";
import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeader, { Accent } from "../ui/SectionHeader.jsx";

function Stars() {
  return (
    <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-gold text-gold" aria-hidden="true" />
      ))}
    </div>
  );
}

function Card({ t }) {
  return (
    <figure className="group relative flex h-full w-[85vw] max-w-[440px] shrink-0 flex-col border border-ink/8 bg-paper p-8 transition-colors duration-500 hover:border-gold/50 sm:w-[440px]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-6 font-accent text-[7rem] leading-none text-gold/15 italic select-none"
      >
        ”
      </span>
      <Stars />
      <blockquote className="mt-6 flex-1">
        <p className="font-accent text-[1.4rem] leading-[1.45] text-ink italic">
          “{t.quote}”
        </p>
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/8 pt-6">
        <img
          src={t.avatar}
          alt={`Portrait of ${t.name}`}
          loading="lazy"
          decoding="async"
          className="size-12 rounded-full object-cover grayscale-[25%]"
        />
        <div>
          <p className="font-display text-[15px] text-ink">{t.name}</p>
          <p className="mt-0.5 text-[10px] font-medium tracking-[0.24em] text-gold-deep uppercase">
            {t.role}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 overflow-hidden bg-ivory-soft py-28 lg:py-40">
      <Container>
        <SectionHeader
          index="05"
          align="center"
          eyebrow="Client Words"
          title={
            <>
              Trusted with the <Accent>irreplaceable</Accent>
            </>
          }
          description="4.9 / 5 across 320+ verified client reviews — and a 98% retention rate that speaks more quietly, and more loudly, than any campaign."
        />
      </Container>

      {/* Drifting marquee — pauses on hover, static under reduced motion */}
      <Reveal delay={0.15}>
        <div className="marquee mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
          <div className="marquee-track flex w-max gap-7 pr-7 motion-safe:animate-marquee">
            {testimonials.map((t) => (
              <Card key={t.name} t={t} />
            ))}
            {/* Duplicate set for the seamless loop — hidden from AT */}
            <div aria-hidden="true" className="contents">
              {testimonials.map((t) => (
                <Card key={`${t.name}-dup`} t={t} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Container>
        <Reveal delay={0.2}>
          <p className="mt-14 text-center text-[11px] font-medium tracking-[0.3em] text-stone/80 uppercase">
            4.9 ★ average · 320+ verified reviews · 98% client retention
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
