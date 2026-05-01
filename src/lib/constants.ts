// Site-wide constants. Single source of truth for content + business info.
// Edit these once and they propagate to every page, schema block, and meta tag.

export const SITE = {
  name: "Amy Eubanks Photography",
  shortName: "Amy Eubanks",
  url: "https://www.amyeubanksphotography.com",
  tagline: "Luxury boudoir & wedding photography in Effingham, IL",
  description:
    "Luxury boudoir and wedding photography in Effingham and across central Illinois. Helping women see the beauty that is in themselves again.",
  email: "Amyeubanks20@gmail.com",
  phone: "+12178219218",
  phoneDisplay: "(217) 821-9218",
  address: {
    street: "505 South Maple Street",
    city: "Effingham",
    region: "IL",
    postal: "62401",
    country: "US",
  },
  geo: {
    lat: 39.1199,
    lng: -88.5434,
  },
  social: {
    instagram: "https://www.instagram.com/amyeubanksphotography",
    facebook: "https://www.facebook.com/amyeubanksphotography",
  },
  hours: [
    { day: "Tuesday", open: "10:00", close: "18:00" },
    { day: "Wednesday", open: "10:00", close: "18:00" },
    { day: "Thursday", open: "10:00", close: "18:00" },
    { day: "Friday", open: "10:00", close: "18:00" },
    { day: "Saturday", open: "09:00", close: "20:00" },
  ],
  // Areas served — used in LocalBusiness schema and on-page copy
  serviceArea: [
    "Effingham, IL",
    "Champaign, IL",
    "Decatur, IL",
    "Springfield, IL",
    "Mattoon, IL",
    "Charleston, IL",
    "Vandalia, IL",
    "Central Illinois",
    "Southern Illinois",
  ],
} as const;

// Amy's own brand voice — preserved exactly. Do not rewrite these lines.
export const BRAND_LINES = {
  headline: "Do the photoshoot.",
  subline: "That transformation is why I do this.",
  mission: "Helping women see the beauty that is in themselves again.",
} as const;

// Pricing — keep public-facing. Both already pulled from her live site or
// agreed during the proposal. Amy can edit these at any time without code.
export const PRICING = {
  boudoirStart: 1499,
  boudoirTypical: 2000,
  weddingStart: 2800,
  paymentPlanProvider: "Affirm",
} as const;
