import { Mail, Phone } from "lucide-react";
import { agents } from "../../data/agents.js";
import { waLink } from "../../data/site.js";
import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeader, { Accent } from "../ui/SectionHeader.jsx";
import Tilt3D from "../ui/Tilt3D.jsx";

function WhatsAppGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function ContactIcon({ href, label, children, external = false }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="grid size-11 place-items-center border border-ink/15 text-ink transition-all duration-300 hover:border-gold-deep hover:bg-gold-deep hover:text-ivory"
    >
      {children}
    </a>
  );
}

export default function Agents() {
  return (
    <section id="team" className="scroll-mt-20 bg-paper py-28 lg:py-40">
      <Container>
        <SectionHeader
          index="04"
          eyebrow="The Advisory Team"
          title={
            <>
              Advisors, not <Accent>agents.</Accent>
            </>
          }
          description="Senior specialists only — each advisor manages a deliberately small book of clients, so every mandate receives partner-level attention."
        />

        <div className="mt-16 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {agents.map((a, i) => (
            <Reveal key={a.name} delay={0.08 * i} className="group">
              <Tilt3D max={6} scale={1.01} className="relative aspect-[3/4] overflow-hidden bg-ivory">
                <div className="absolute inset-0">
                  <img
                    src={a.image}
                    alt={a.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 ease-luxe group-hover:scale-[1.05] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <p className="absolute bottom-4 left-4 text-[10px] font-medium tracking-[0.25em] text-ivory uppercase opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {a.record}
                  </p>
                </div>
              </Tilt3D>

              <div className="border border-t-0 border-ink/8 p-5">
                <h3 className="font-display text-xl text-ink">{a.name}</h3>
                <p className="mt-1 text-[11px] font-medium tracking-[0.22em] text-gold-deep uppercase">
                  {a.role}
                </p>
                <p className="mt-2.5 text-[13px] font-light text-stone">{a.languages}</p>

                <div className="mt-5 flex items-center gap-2.5 border-t border-ink/8 pt-5">
                  <ContactIcon href={a.phoneHref} label={`Call ${a.name}`}>
                    <Phone className="size-4" aria-hidden="true" />
                  </ContactIcon>
                  <ContactIcon href={`mailto:${a.email}`} label={`Email ${a.name}`}>
                    <Mail className="size-4" aria-hidden="true" />
                  </ContactIcon>
                  <ContactIcon
                    href={waLink(`Hello ${a.name.split(" ")[0]} — I'd like to discuss a property matter.`)}
                    label={`Message ${a.name} on WhatsApp`}
                    external
                  >
                    <WhatsAppGlyph className="size-4" />
                  </ContactIcon>
                  <span className="ml-auto text-[10px] font-medium tracking-[0.2em] text-stone/70 uppercase">
                    {a.phone}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
