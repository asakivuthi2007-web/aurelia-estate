const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=80`;

export const agents = [
  {
    name: "Alexander Whitmore",
    role: "Managing Partner · Dubai",
    record: "$640M career sales",
    languages: "English · Arabic · French",
    phone: "+971 50 182 4400",
    phoneHref: "tel:+971501824400",
    email: "a.whitmore@aurelia-estates.com",
    image: img("photo-1560250097-0b93528c311a"),
    alt: "Portrait of Alexander Whitmore in a navy suit",
  },
  {
    name: "Amara Chen",
    role: "Director, Private Clients · London",
    record: "$420M career sales",
    languages: "English · Mandarin",
    phone: "+44 20 7946 0810",
    phoneHref: "tel:+442079460810",
    email: "a.chen@aurelia-estates.com",
    image: img("photo-1573496359142-b8d87734a5a2"),
    alt: "Portrait of Amara Chen in professional attire",
  },
  {
    name: "Daniel Okafor",
    role: "Head of Commercial · Dubai",
    record: "$510M career sales",
    languages: "English · Yoruba · Arabic",
    phone: "+971 50 771 2280",
    phoneHref: "tel:+971507712280",
    email: "d.okafor@aurelia-estates.com",
    image: img("photo-1556157382-97eda2d62296"),
    alt: "Portrait of Daniel Okafor smiling in a dark suit",
  },
  {
    name: "Sofia Marchetti",
    role: "Senior Advisor · New York",
    record: "$380M career sales",
    languages: "English · Italian · Spanish",
    phone: "+1 212 555 0144",
    phoneHref: "tel:+12125550144",
    email: "s.marchetti@aurelia-estates.com",
    image: img("photo-1580489944761-15a19d654956"),
    alt: "Portrait of Sofia Marchetti with a confident smile",
  },
];
