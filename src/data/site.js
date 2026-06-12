export const site = {
  name: "Aurelia Estates",
  tagline: "Private Real Estate",
  est: 1998,
  phone: "+971 4 555 0182",
  phoneHref: "tel:+97145550182",
  email: "enquiries@aurelia-estates.com",
  whatsapp: "971501824400",
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
  offices: [
    {
      city: "Dubai",
      address: "Level 42, Marina Gate I, Dubai Marina",
      phone: "+971 4 555 0182",
    },
    {
      city: "London",
      address: "12 Motcomb Street, Belgravia, SW1X",
      phone: "+44 20 7946 0810",
    },
    {
      city: "New York",
      address: "445 Park Avenue, 9th Floor, Manhattan",
      phone: "+1 212 555 0144",
    },
  ],
};

export const nav = [
  { label: "Residences", href: "#properties" },
  { label: "Why Aurelia", href: "#why" },
  { label: "Collections", href: "#categories" },
  { label: "Advisors", href: "#team" },
  { label: "Clients", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: 2.4, decimals: 1, prefix: "$", suffix: "B+", label: "In residences sold" },
  { value: 1250, suffix: "+", label: "Private placements" },
  { value: 28, label: "Years of excellence" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export const press = [
  { name: "Forbes", className: "font-serif font-bold tracking-tight" },
  { name: "FINANCIAL TIMES", className: "font-serif tracking-[0.12em]" },
  { name: "Bloomberg", className: "font-sans font-semibold tracking-tight" },
  { name: "MANSION GLOBAL", className: "font-display tracking-[0.22em]" },
  { name: "AD", className: "font-display tracking-[0.3em]" },
];

/** WhatsApp deep-link with a pre-filled message. */
export const waLink = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
