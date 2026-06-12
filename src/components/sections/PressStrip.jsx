import { press } from "../../data/site.js";
import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";

export default function PressStrip() {
  return (
    <section className="border-b border-ink/8 bg-ivory" aria-label="Press features">
      <Container className="py-10">
        <Reveal className="flex flex-col items-center gap-7 lg:flex-row lg:gap-12">
          <p className="shrink-0 text-[10px] font-medium tracking-[0.4em] text-stone/70 uppercase">
            As featured in
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
            {press.map((p) => (
              <li
                key={p.name}
                className={`text-lg text-ink/35 transition-colors duration-300 hover:text-ink/65 ${p.className}`}
              >
                {p.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
