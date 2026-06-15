import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { heroStats } from "../../data/site.js";
import { EXPO } from "../../lib/motion.js";
import AnimatedNumber from "../ui/AnimatedNumber.jsx";
import Button from "../ui/Button.jsx";
import Magnetic from "../ui/Magnetic.jsx";
import MaskLines from "../ui/MaskText.jsx";

function Select({ id, label, value, onChange, options }) {
  return (
    <div className="relative px-6 py-4.5">
      <label
        htmlFor={id}
        className="block text-[10px] font-medium tracking-[0.3em] text-gold-bright uppercase"
      >
        {label}
      </label>
      <div className="relative mt-1.5">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full cursor-pointer appearance-none bg-transparent pr-7 text-[15px] font-light text-ivory focus:outline-none [&>option]:bg-ink [&>option]:text-ivory"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-gold"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function Hero({ onSearch, introDone }) {
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");
  const [budget, setBudget] = useState("All");

  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fgOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  // Cursor-reactive depth — background drifts opposite the pointer
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 18, mass: 0.6 });
  const my = useSpring(myRaw, { stiffness: 60, damping: 18, mass: 0.6 });
  const bgX = useTransform(mx, [-0.5, 0.5], ["18px", "-18px"]);
  const bgMouseY = useTransform(my, [-0.5, 0.5], ["12px", "-12px"]);
  const contentX = useTransform(mx, [-0.5, 0.5], ["-7px", "7px"]);

  const onPointerMove = (e) => {
    if (reduce) return;
    mxRaw.set(e.clientX / window.innerWidth - 0.5);
    myRaw.set(e.clientY / window.innerHeight - 0.5);
  };

  const show = (delay, y = 30) => ({
    initial: { opacity: 0, y },
    animate: introDone ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease: EXPO, delay },
  });

  const submit = (e) => {
    e.preventDefault();
    onSearch({ location, type });
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] flex-col bg-ink-deep"
    >
      {/* Backdrop with scroll parallax, cursor depth + slow Ken Burns drift */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={reduce ? {} : { y: bgY }}
          className="absolute inset-[-12%_-4%_0]"
        >
          <motion.div style={reduce ? {} : { x: bgX, y: bgMouseY }} className="h-full w-full">
            <motion.img
              initial={{ opacity: 0 }}
              animate={introDone ? { opacity: 1 } : {}}
              transition={{ duration: 1.6, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2100&q=80"
              alt="A modern architectural villa glowing at dusk, reflected in its infinity pool"
              fetchPriority="high"
              className="h-full w-full object-cover motion-safe:animate-hero-zoom"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/80 via-ink-deep/40 to-ink-deep" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/70 via-transparent to-ink-deep/30" />
        <div className="absolute inset-0 bg-noise opacity-[0.05]" aria-hidden="true" />
      </div>

      {/* Content */}
      <motion.div
        style={reduce ? {} : { opacity: fgOpacity, y: fgY, x: contentX }}
        className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pt-36 pb-16 sm:px-8 lg:px-12"
      >
        <motion.p
          {...show(0.15, 20)}
          className="flex items-center gap-3 text-[11px] font-medium tracking-[0.4em] text-gold-bright uppercase"
        >
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
          Private Real Estate · Dubai — London — New York
        </motion.p>

        <h1 className="mt-8 max-w-5xl font-display text-[3rem] leading-[1.02] tracking-[-0.01em] text-ivory sm:text-[4.2rem] lg:text-[5.4rem] xl:text-[6rem]">
          <MaskLines
            start={introDone}
            delay={0.25}
            lines={[
              "The art of acquiring",
              <em
                key="accent"
                className="font-accent text-[1.07em] text-gold-bright italic"
              >
                the extraordinary.
              </em>,
            ]}
          />
        </h1>

        <motion.p
          {...show(0.55, 24)}
          className="mt-8 max-w-xl text-lg leading-relaxed font-light text-mist"
        >
          For twenty-eight years, Aurelia has quietly placed the world's most
          discerning clients into its most coveted addresses.
        </motion.p>

        <motion.div {...show(0.7, 24)} className="mt-10 flex flex-wrap items-center gap-5">
          <Magnetic>
            <Button href="#properties">Explore the Collection</Button>
          </Magnetic>
          <Magnetic strength={0.2}>
            <Button href="#valuation" variant="outline-light">
              Private Consultation
            </Button>
          </Magnetic>
        </motion.div>

        {/* Glass search panel */}
        <motion.form
          {...show(0.85, 30)}
          onSubmit={submit}
          aria-label="Property search"
          className="relative mt-16 max-w-4xl border border-white/15 bg-white/[0.07] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px hairline-gold" />
          <div className="grid divide-y divide-white/10 md:grid-cols-[1.1fr_1.1fr_1fr_auto] md:divide-x md:divide-y-0">
            <Select
              id="search-location"
              label="Location"
              value={location}
              onChange={setLocation}
              options={[
                { value: "All", label: "All locations" },
                { value: "Dubai", label: "Dubai" },
                { value: "London", label: "London" },
                { value: "New York", label: "New York" },
              ]}
            />
            <Select
              id="search-type"
              label="Residence type"
              value={type}
              onChange={setType}
              options={[
                { value: "All", label: "All types" },
                { value: "Penthouse", label: "Penthouse" },
                { value: "Villa", label: "Villa" },
                { value: "House", label: "House" },
                { value: "Apartment", label: "Apartment" },
                { value: "Commercial", label: "Commercial" },
                { value: "Land", label: "Land" },
              ]}
            />
            <Select
              id="search-budget"
              label="Budget"
              value={budget}
              onChange={setBudget}
              options={[
                { value: "All", label: "Any budget" },
                { value: "1-5", label: "$1M – $5M" },
                { value: "5-10", label: "$5M – $10M" },
                { value: "10+", label: "$10M +" },
              ]}
            />
            <button
              type="submit"
              className="group/search flex min-h-14 cursor-pointer items-center justify-center gap-3 bg-gold px-9 text-[11px] font-medium tracking-[0.28em] text-ink-deep uppercase transition-colors duration-300 hover:bg-gold-bright md:min-h-full"
            >
              <Search
                className="size-4 transition-transform duration-300 group-hover/search:rotate-90"
                aria-hidden="true"
              />
              Search
            </button>
          </div>
        </motion.form>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.6 }}
        aria-hidden="true"
        className="absolute right-10 bottom-36 hidden flex-col items-center gap-4 xl:flex"
      >
        <span className="text-[9px] font-medium tracking-[0.5em] text-mist/70 uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative block h-16 w-px overflow-hidden bg-white/15">
          <span className="absolute top-0 left-0 h-3 w-px bg-gold animate-scroll-dot" />
        </span>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: EXPO, delay: 1.15 }}
        className="relative border-t border-white/10 bg-ink-deep/40 backdrop-blur-sm"
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 lg:py-10 ${i !== 0 ? "border-l border-white/10 pl-6 lg:pl-10" : ""} ${
                i === 2 ? "max-lg:border-t max-lg:border-l-0 max-lg:pl-0 max-lg:border-white/10" : ""
              } ${i === 3 ? "max-lg:border-t max-lg:border-white/10" : ""}`}
            >
              <p className="font-display text-[2rem] text-ivory lg:text-[2.6rem]">
                <AnimatedNumber
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </p>
              <p className="mt-2 text-[10px] font-medium tracking-[0.28em] text-mist/80 uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
