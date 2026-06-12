import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, ChevronDown, Loader2, PhoneCall } from "lucide-react";
import { site } from "../../data/site.js";
import { EASE } from "../../lib/motion.js";
import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeader, { Accent } from "../ui/SectionHeader.jsx";

/* ── Form primitives (dark glass) ─────────────────────────── */

const fieldClasses =
  "min-h-12 w-full border border-white/15 bg-white/[0.04] px-4 text-[15px] font-light text-ivory placeholder:text-mist/45 transition-colors duration-300 focus:border-gold/70 focus:outline-none";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[10px] font-medium tracking-[0.28em] text-mist uppercase"
      >
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-light text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({ id, label, value, onChange, options }) {
  return (
    <Field id={id} label={label}>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldClasses} cursor-pointer appearance-none pr-9 [&>option]:bg-ink [&>option]:text-ivory`}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-gold"
          aria-hidden="true"
        />
      </div>
    </Field>
  );
}

/* ── Validation helpers ───────────────────────────────────── */

const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validPhone = (v) => /^[+0-9][0-9 ()-]{6,}$/.test(v.trim());

/* ── Main enquiry form (valuation / sell) ─────────────────── */

function EnquiryForm() {
  const [tab, setTab] = useState("valuation");
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    location: "Dubai",
    type: "Apartment",
    bedrooms: "3",
    timeframe: "Within 3 months",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) =>
    setValues((v) => ({ ...v, [key]: e.target?.value ?? e }));

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!validPhone(values.phone))
      next.phone = "Please enter a valid phone number, including country code.";
    if (!validEmail(values.email)) next.email = "Please enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    // Front-end demo: replace with your API / CRM endpoint.
    setTimeout(() => setStatus("success"), 1100);
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex h-full min-h-[480px] flex-col items-center justify-center px-8 py-16 text-center"
      >
        <span className="grid size-16 place-items-center rounded-full border border-gold/50 text-gold">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-7 font-display text-3xl text-ivory">
          Received, <em className="font-accent italic text-gold-bright">discreetly.</em>
        </h3>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed font-light text-mist">
          A senior advisor will contact you within 24 hours. Your details are
          never shared, listed or added to public databases.
        </p>
        <p className="mt-6 text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
          Reference · AE-{String(Date.now()).slice(-6)}
        </p>
      </motion.div>
    );
  }

  const isValuation = tab === "valuation";

  return (
    <div className="p-7 sm:p-9">
      {/* Tabs */}
      <div className="grid grid-cols-2" role="tablist" aria-label="Enquiry type">
        {[
          { id: "valuation", label: "Free Valuation" },
          { id: "sell", label: "Sell With Us" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`relative cursor-pointer pb-4 text-[11px] font-medium tracking-[0.26em] uppercase transition-colors duration-300 ${
              tab === t.id ? "text-ivory" : "text-mist/60 hover:text-mist"
            }`}
          >
            {t.label}
            {tab === t.id && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-gold"
                transition={{ duration: 0.4, ease: EASE }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="h-px bg-white/10" />

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="lead-name" label="Full name" error={errors.name}>
            <input
              id="lead-name"
              type="text"
              autoComplete="name"
              placeholder="Alexandra Sterling"
              value={values.name}
              onChange={set("name")}
              className={fieldClasses}
            />
          </Field>
          <Field id="lead-phone" label="Phone" error={errors.phone}>
            <input
              id="lead-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+971 50 000 0000"
              value={values.phone}
              onChange={set("phone")}
              className={fieldClasses}
            />
          </Field>
        </div>

        <Field id="lead-email" label="Email" error={errors.email}>
          <input
            id="lead-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={set("email")}
            className={fieldClasses}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id="lead-location"
            label="Property location"
            value={values.location}
            onChange={set("location")}
            options={["Dubai", "London", "New York", "Other"]}
          />
          <SelectField
            id="lead-type"
            label="Property type"
            value={values.type}
            onChange={set("type")}
            options={["Apartment", "Penthouse", "Villa", "House", "Commercial", "Land"]}
          />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="space-y-5"
          >
            {isValuation ? (
              <SelectField
                id="lead-bedrooms"
                label="Bedrooms"
                value={values.bedrooms}
                onChange={set("bedrooms")}
                options={["Studio", "1", "2", "3", "4", "5", "6+"]}
              />
            ) : (
              <>
                <SelectField
                  id="lead-timeframe"
                  label="When do you wish to sell?"
                  value={values.timeframe}
                  onChange={set("timeframe")}
                  options={[
                    "As soon as possible",
                    "Within 3 months",
                    "Within 6 months",
                    "Exploring options",
                  ]}
                />
                <Field id="lead-message" label="Notes (optional)">
                  <textarea
                    id="lead-message"
                    rows={3}
                    placeholder="Tell us about the property…"
                    value={values.message}
                    onChange={set("message")}
                    className={`${fieldClasses} resize-none py-3`}
                  />
                </Field>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <button
          type="submit"
          disabled={status === "loading"}
          className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 bg-gold text-[11px] font-medium tracking-[0.3em] text-ink-deep uppercase transition-all duration-300 hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending securely…
            </>
          ) : isValuation ? (
            "Request My Valuation"
          ) : (
            "Request a Seller Consultation"
          )}
        </button>

        <p className="text-center text-xs leading-relaxed font-light text-mist/55">
          Strictly confidential. No obligation, no public listing without your
          written consent.
        </p>
      </form>
    </div>
  );
}

/* ── Callback mini-form ───────────────────────────────────── */

function CallbackForm() {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("idle"); // idle | error | done

  const submit = (e) => {
    e.preventDefault();
    if (!validPhone(phone)) {
      setState("error");
      return;
    }
    setState("done");
  };

  if (state === "done") {
    return (
      <p className="flex items-center gap-3 border border-gold/40 px-5 py-4 text-sm font-light text-gold-bright">
        <Check className="size-4 shrink-0" aria-hidden="true" />
        Noted — an advisor will call you back within one business hour.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="callback-phone" className="sr-only">
            Phone number for callback
          </label>
          <input
            id="callback-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+971 50 000 0000"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (state === "error") setState("idle");
            }}
            className={fieldClasses}
          />
        </div>
        <button
          type="submit"
          className="flex min-h-12 cursor-pointer items-center justify-center gap-2.5 border border-gold/60 px-6 text-[11px] font-medium tracking-[0.26em] text-gold-bright uppercase transition-all duration-300 hover:bg-gold hover:text-ink-deep"
        >
          <PhoneCall className="size-4" aria-hidden="true" />
          Request Callback
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-2 text-xs font-light text-red-300">
          Please enter a valid phone number, including country code.
        </p>
      )}
    </form>
  );
}

/* ── Section ──────────────────────────────────────────────── */

export default function LeadGeneration() {
  return (
    <section id="valuation" className="relative scroll-mt-20 overflow-hidden bg-ink-deep py-28 lg:py-40">
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 [background:radial-gradient(closest-side,rgba(197,165,114,0.12),transparent)]"
      />
      <div className="absolute inset-0 bg-noise opacity-[0.04]" aria-hidden="true" />

      <Container className="relative">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Copy + callback */}
          <div className="flex flex-col justify-center">
            <SectionHeader
              index="06"
              tone="dark"
              eyebrow="Sell & Valuations"
              title={
                <>
                  Know what your property <Accent tone="dark">truly commands.</Accent>
                </>
              }
              description="Most owners undervalue scarcity. Our advisory desk produces a confidential, evidence-based valuation — then a strategy to realise it."
            />

            <ul className="mt-10 space-y-5">
              {[
                "Confidential valuation delivered within 24 hours",
                "Global exposure to 4,000+ vetted buyers in 38 countries",
                "One senior advisor, end to end — never handed down",
              ].map((line, i) => (
                <Reveal key={line} delay={0.08 * i}>
                  <li className="flex items-start gap-4">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center border border-gold/50 text-gold">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[16px] font-light text-mist">{line}</span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.2} className="mt-12 border-t border-white/10 pt-9">
              <p className="text-[11px] font-medium tracking-[0.32em] text-gold uppercase">
                Prefer to talk?
              </p>
              <p className="mt-2.5 mb-5 text-sm font-light text-mist">
                Leave a number and a senior advisor — not a call centre — will
                phone you back. Or call us directly on{" "}
                <a
                  href={site.phoneHref}
                  className="text-ivory underline decoration-gold/60 underline-offset-4 transition-colors duration-300 hover:text-gold-bright"
                >
                  {site.phone}
                </a>
                .
              </p>
              <CallbackForm />
            </Reveal>
          </div>

          {/* Glass form card */}
          <Reveal delay={0.12} y={36}>
            <div className="relative border border-white/12 bg-white/[0.05] shadow-[0_48px_120px_-32px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
              <span aria-hidden="true" className="absolute -top-px -left-px size-7 border-t border-l border-gold/70" />
              <span aria-hidden="true" className="absolute -top-px -right-px size-7 border-t border-r border-gold/70" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px size-7 border-b border-l border-gold/70" />
              <span aria-hidden="true" className="absolute -right-px -bottom-px size-7 border-r border-b border-gold/70" />
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
