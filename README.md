# Aurelia Estates — Private Real Estate

A premium real estate agency website. Dubai · London · New York.

Built with **React 19 · Vite 7 · Tailwind CSS v4 · Framer Motion 12 · Lucide icons**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle → dist/
npm run preview  # serve the production build
```

Deploy the `dist/` folder to Vercel, Netlify, Cloudflare Pages or any static host.

## Structure

```
src/
  App.jsx                     Page assembly + shared listing filter state
  index.css                   Design tokens (@theme): palette, fonts, easing, keyframes
  lib/motion.js               Shared easing curve, reveal preset, smooth-scroll helper
  data/                       All content lives here — edit copy without touching UI
    site.js                   Brand, contacts, WhatsApp number, nav, stats, offices
    properties.js             Featured listings
    categories.js             Collection cards
    agents.js                 Advisory team
    testimonials.js           Client reviews
  components/
    ui/                       Button, Container, SectionHeader, Reveal, AnimatedNumber
    layout/                   Navbar, Footer, sticky WhatsAppButton
    sections/                 Hero, PressStrip, FeaturedProperties, PropertyCard,
                              WhyChooseUs, Categories, Agents, Testimonials,
                              LeadGeneration (valuation / seller / callback forms)
```

## Wiring it up for production

- **Forms** — `LeadGeneration.jsx` simulates submission (`setTimeout`). Replace the
  marked block with a `fetch` to your CRM, API route, or a service such as
  Formspree / Basin. The same applies to the newsletter form in `Footer.jsx`.
- **WhatsApp** — set the real number in `src/data/site.js` (`whatsapp`, digits only,
  country code included). All WhatsApp deep links across the site derive from it.
- **Listings** — swap the Unsplash URLs in `src/data/properties.js` for your own
  photography (keep ~4:3, ≥1100px wide) and update prices, specs and badges.
- **SEO** — title, description, Open Graph and `RealEstateAgent` JSON-LD live in
  `index.html`.

## Design system

| Token | Value | Use |
|---|---|---|
| `ink / ink-deep / ink-soft` | `#0c1322 / #080d18 / #131d31` | Dark sections, footer |
| `ivory / ivory-soft / paper` | `#f5f1e8 / #faf8f2 / #ffffff` | Light sections, cards |
| `gold / gold-bright / gold-deep` | `#c5a572 / #ddc394 / #7e6133` | Accents, CTAs, text-on-light |
| `stone / mist` | `#67635a / #a9b1c0` | Muted text on light / dark |

Typography: **Marcellus** (display) · **Jost** (body/UI) · **Cormorant Garamond
italic** (editorial accents). Motion: a single shared ease
`cubic-bezier(0.22, 1, 0.36, 1)` everywhere; reduced motion is respected globally
via `MotionConfig` and CSS media queries.
