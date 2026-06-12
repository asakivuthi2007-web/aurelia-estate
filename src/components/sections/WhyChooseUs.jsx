import { Globe, KeyRound, ShieldCheck, TrendingUp } from "lucide-react";
import AnimatedNumber from "../ui/AnimatedNumber.jsx";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";
import Magnetic from "../ui/Magnetic.jsx";
import ParallaxImg from "../ui/ParallaxImg.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeader, { Accent } from "../ui/SectionHeader.jsx";

const BENEFITS = [
  {
    n: "01",
    icon: KeyRound,
    title: "Off-Market Portfolio",
    text: "Up to 60% of our sales never reach the open market. Clients see what others cannot.",
  },
  {
    n: "02",
    icon: Globe,
    title: "Global Private Network",
    text: "4,000+ vetted buyers and family offices across 38 countries, matched discreetly.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Absolute Discretion",
    text: "NDA-backed processes, private viewings and unlisted marketing as standard.",
  },
  {
    n: "04",
    icon: TrendingUp,
    title: "Precision Valuation",
    text: "Data-led pricing strategy that consistently achieves 98.7% of guide price.",
  },
];

const METRICS = [
  { value: 31, label: "Average days to exchange" },
  { value: 98.7, decimals: 1, suffix: "%", label: "Of guide price achieved" },
  { value: 640, prefix: "$", suffix: "M", label: "Assets under advisory" },
];

function CircularStamp() {
  return (
    <div
      aria-hidden="true"
      className="absolute -top-9 -right-9 hidden size-28 place-items-center md:grid"
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow">
        <defs>
          <path
            id="stamp-circle"
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
          />
        </defs>
        <text className="fill-gold text-[10px] tracking-[3.2px] uppercase">
          <textPath href="#stamp-circle">
            Est. 1998 · Private Estates · Worldwide ·
          </textPath>
        </text>
      </svg>
      <span className="size-2.5 rotate-45 bg-gold" />
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative scroll-mt-20 overflow-hidden bg-ink py-28 lg:py-40">
      <div className="absolute inset-0 bg-noise opacity-[0.04]" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-10 font-display text-[26rem] leading-none text-ivory/[0.025] select-none"
      >
        A
      </span>

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Imagery */}
          <div className="relative lg:col-span-5">
            <Reveal className="relative">
              <div className="absolute -top-5 -left-5 h-full w-full border border-gold/30" aria-hidden="true" />
              <ParallaxImg
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
                alt="Warmly lit designer living room with sculptural furniture"
                speed={0.09}
                className="relative aspect-[3/4]"
                loading="lazy"
                decoding="async"
              />
              <CircularStamp />
            </Reveal>
            <Reveal
              delay={0.18}
              className="absolute -right-4 -bottom-12 w-1/2 border-[6px] border-ink shadow-[0_28px_60px_-20px_rgba(0,0,0,0.6)] sm:-right-8 lg:-right-12"
            >
              <ParallaxImg
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
                alt="Resort-style villa terrace and pool at dusk"
                speed={0.06}
                className="aspect-[4/3]"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>

          {/* Copy */}
          <div className="pt-10 lg:col-span-7 lg:pt-0">
            <SectionHeader
              index="02"
              tone="dark"
              eyebrow="Why Aurelia"
              title={
                <>
                  Where capital meets <Accent tone="dark">discretion.</Accent>
                </>
              }
              description="We are not a listings portal. We are a private advisory house — a small team handling a small number of exceptional properties with institutional rigour."
            />

            <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {BENEFITS.map((b, i) => (
                <Reveal key={b.title} delay={0.08 * i} className="group">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-sm tracking-[0.2em] text-gold/80">
                      {b.n}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-white/10 transition-colors duration-500 group-hover:bg-gold/40" />
                    <b.icon
                      className="size-[18px] text-gold/80 transition-colors duration-300 group-hover:text-gold-bright"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-ivory">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed font-light text-mist">
                    {b.text}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-14 grid grid-cols-3 border-y border-white/10">
              {METRICS.map((m, i) => (
                <div
                  key={m.label}
                  className={`py-8 ${i !== 0 ? "border-l border-white/10 pl-5 lg:pl-8" : ""}`}
                >
                  <p className="font-display text-2xl text-gold-bright lg:text-[2.1rem]">
                    <AnimatedNumber
                      value={m.value}
                      prefix={m.prefix}
                      suffix={m.suffix}
                      decimals={m.decimals}
                    />
                  </p>
                  <p className="mt-1.5 text-[10px] font-medium tracking-[0.22em] text-mist/80 uppercase">
                    {m.label}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.16} className="mt-12 flex flex-wrap gap-5">
              <Magnetic strength={0.2}>
                <Button href="#valuation">Start a Conversation</Button>
              </Magnetic>
              <Button href="#team" variant="outline-light">
                Meet the Advisors
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
