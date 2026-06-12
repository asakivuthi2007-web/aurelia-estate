const img = (id, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories = [
  {
    label: "Apartments & Penthouses",
    count: "124 residences",
    filter: "Apartment",
    image: img("photo-1460317442991-0ec209397118"),
    alt: "Contemporary apartment building facade against a clear sky",
  },
  {
    label: "Villas & Houses",
    count: "86 residences",
    filter: "Villa",
    image: img("photo-1600596542815-ffad4c1539a9"),
    alt: "Minimalist white villa with private pool at dusk",
  },
  {
    label: "Commercial",
    count: "39 assets",
    filter: "Commercial",
    image: img("photo-1444723121867-7a241cacace9"),
    alt: "City skyline of glass office towers at golden hour",
  },
  {
    label: "Land & Development",
    count: "21 parcels",
    filter: "Land",
    image: img("photo-1500382017468-9049fed747ef"),
    alt: "Open land parcel under a warm evening sky",
  },
];
