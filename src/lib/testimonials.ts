// Testimonials — placeholder structure ready to receive Amy's real
// 30-quote VIP-page archive. Each entry is wired into the Review schema
// generator at lib/schema.ts. Replace `body`, `author`, and `service`
// values with real ones at signing; structure stays identical.

export type Testimonial = {
  id: string;
  body: string;
  author: string; // First name + initial only is fine for boudoir
  location?: string; // City, IL — optional but adds local SEO weight
  service: "boudoir" | "wedding";
  rating: 1 | 2 | 3 | 4 | 5;
  date: string; // ISO date — used in Review schema
};

// NOTE TO AMY (and Drew): these are placeholders styled to mimic the
// shape of real boudoir + wedding testimonials so Amy can see exactly
// what her real ones will look like once dropped in. Replace before
// going live.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "p1",
    body: "I walked in nervous and walked out feeling like I'd just remembered who I was. Amy made the whole thing feel safe — and the photos are extraordinary.",
    author: "[Real client] — REPLACE",
    location: "Effingham, IL",
    service: "boudoir",
    rating: 5,
    date: "2025-09-12",
  },
  {
    id: "p2",
    body: "The way Amy directed me made it impossible to feel awkward. I have never seen myself the way I see myself in these photos.",
    author: "[Real client] — REPLACE",
    location: "Decatur, IL",
    service: "boudoir",
    rating: 5,
    date: "2025-08-21",
  },
  {
    id: "p3",
    body: "Our wedding day flew by but every moment we cared about is in the gallery. Amy was calm, fast, and somehow everywhere at once.",
    author: "[Real couple] — REPLACE",
    location: "Mattoon, IL",
    service: "wedding",
    rating: 5,
    date: "2025-10-04",
  },
  {
    id: "p4",
    body: "I gave Amy a folder of inspiration and she gave me back something better than anything I had pinned. She actually saw me.",
    author: "[Real client] — REPLACE",
    location: "Champaign, IL",
    service: "boudoir",
    rating: 5,
    date: "2025-07-30",
  },
  {
    id: "p5",
    body: "We have shown the prints to every relative twice. Amy made our family look like a movie. We will book her again for every milestone we have.",
    author: "[Real couple] — REPLACE",
    location: "Springfield, IL",
    service: "wedding",
    rating: 5,
    date: "2025-06-14",
  },
  {
    id: "p6",
    body: "I cried looking at the gallery. Not in a sad way — in a 'I have not looked at myself with kindness in years' way. That is what Amy does.",
    author: "[Real client] — REPLACE",
    location: "Effingham, IL",
    service: "boudoir",
    rating: 5,
    date: "2025-05-18",
  },
];

// Aggregate rating values used in LocalBusiness AggregateRating schema.
// These are auto-derived; do not hardcode separately.
export const aggregateRating = () => {
  const total = TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0);
  return {
    ratingValue: (total / TESTIMONIALS.length).toFixed(1),
    reviewCount: TESTIMONIALS.length,
  };
};
