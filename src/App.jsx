import { useState } from "react";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "./lib/SmoothScroll.jsx";
import Cursor from "./components/ui/Cursor.jsx";
import Preloader from "./components/ui/Preloader.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import WhatsAppButton from "./components/layout/WhatsAppButton.jsx";
import Hero from "./components/sections/Hero.jsx";
import PressStrip from "./components/sections/PressStrip.jsx";
import FeaturedProperties from "./components/sections/FeaturedProperties.jsx";
import WhyChooseUs from "./components/sections/WhyChooseUs.jsx";
import Categories from "./components/sections/Categories.jsx";
import ShowcaseBand from "./components/sections/ShowcaseBand.jsx";
import Agents from "./components/sections/Agents.jsx";
import Testimonials from "./components/sections/Testimonials.jsx";
import LeadGeneration from "./components/sections/LeadGeneration.jsx";
import { scrollToId } from "./lib/motion.js";

export default function App() {
  // Cinematic intro gate — hero choreography starts as the curtain lifts.
  const [introDone, setIntroDone] = useState(false);
  // Shared listing filter — driven by the hero search and category cards.
  const [filter, setFilter] = useState({ location: "All", type: "All" });

  const searchAndScroll = (next) => {
    setFilter((f) => ({ ...f, ...next }));
    scrollToId("properties");
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#properties"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:px-5 focus:py-3 focus:text-xs focus:tracking-[0.2em] focus:text-ink-deep focus:uppercase"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Cursor />
      <Preloader onDone={() => setIntroDone(true)} />
      <Navbar introDone={introDone} />
      <main>
        <Hero introDone={introDone} onSearch={searchAndScroll} />
        <PressStrip />
        <FeaturedProperties filter={filter} setFilter={setFilter} />
        <WhyChooseUs />
        <Categories onSelect={(type) => searchAndScroll({ type, location: "All" })} />
        <ShowcaseBand />
        <Agents />
        <Testimonials />
        <LeadGeneration />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  );
}
