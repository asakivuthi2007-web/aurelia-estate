const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=200&q=80`;

export const testimonials = [
  {
    quote:
      "Aurelia sourced an off-market penthouse we had been chasing for two years — and closed in eleven days. The discretion was absolute.",
    name: "Omar Al-Rashid",
    role: "Buyer · Palm Jumeirah",
    avatar: img("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    quote:
      "They achieved £400,000 over our guide price through three sealed bids. From valuation to exchange, the process felt effortless.",
    name: "Eleanor Hughes",
    role: "Seller · Belgravia",
    avatar: img("photo-1494790108377-be9c29b29330"),
  },
  {
    quote:
      "The only firm I trust across three continents. Their Manhattan team handled everything while I was in Singapore — flawlessly.",
    name: "Marcus Tan",
    role: "Investor · Manhattan & Dubai",
    avatar: img("photo-1472099645785-5658abf4ff4e"),
  },
];
