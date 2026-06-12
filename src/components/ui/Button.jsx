const VARIANTS = {
  gold: "bg-gold text-ink-deep hover:bg-gold-bright",
  "outline-light":
    "border border-white/30 text-ivory hover:border-gold hover:text-gold-bright",
  "outline-dark":
    "border border-ink/25 text-ink hover:border-gold-deep hover:text-gold-deep",
  "ghost-light": "text-ivory hover:text-gold-bright",
};

/**
 * Letter-spaced, sharp-cornered editorial button.
 * Renders an <a> when `href` is given, otherwise a <button>.
 */
export default function Button({
  href,
  variant = "gold",
  className = "",
  children,
  ...rest
}) {
  const Comp = href ? "a" : "button";
  return (
    <Comp
      href={href}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 px-7 text-[11px] font-medium tracking-[0.28em] uppercase transition-all duration-300 select-none active:scale-[0.98] ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Comp>
  );
}
