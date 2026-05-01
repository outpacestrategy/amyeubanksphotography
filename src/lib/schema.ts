// Schema.org JSON-LD generators. Every page on the site composes
// the relevant schema blocks at render time and emits them through
// the <SchemaJsonLd /> component. Never hardcode JSON-LD strings —
// always build through these functions so changes in constants.ts
// propagate everywhere.

import { SITE, PRICING } from "./constants";
import { TESTIMONIALS, aggregateRating, type Testimonial } from "./testimonials";

const baseUrl = SITE.url;

// LocalBusiness — applies site-wide. The "table stakes" schema the
// audit flagged as missing from the original Showit site.
export const localBusinessSchema = () => {
  const rating = aggregateRating();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}#localbusiness`,
    name: SITE.name,
    image: `${baseUrl}/og-image.jpg`,
    url: baseUrl,
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    areaServed: SITE.serviceArea.map((a) => ({
      "@type": "Place",
      name: a,
    })),
    openingHoursSpecification: SITE.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    })),
    sameAs: [SITE.social.instagram, SITE.social.facebook],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating.ratingValue,
      reviewCount: rating.reviewCount,
    },
  };
};

// Service schema — one per offering. Boudoir and wedding each get
// their own with priceRange + areaServed pulled from constants.
export const serviceSchema = (
  service: "boudoir" | "wedding",
) => {
  const isBoudoir = service === "boudoir";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/${service}#service`,
    serviceType: isBoudoir
      ? "Luxury Boudoir Photography"
      : "Wedding Photography",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${baseUrl}#localbusiness`,
    },
    name: isBoudoir
      ? "Luxury Boudoir Photography Sessions"
      : "Wedding Photography in Central Illinois",
    description: isBoudoir
      ? "Studio-based luxury boudoir sessions for women in Effingham, IL. Includes pre-session consult, session direction, and a finished gallery. Payment plans available through Affirm."
      : "Full-day and elopement wedding photography across central Illinois. Coverage scaled to your timeline, with a finished gallery and print-ready files.",
    areaServed: SITE.serviceArea.map((a) => ({
      "@type": "Place",
      name: a,
    })),
    url: `${baseUrl}/${service}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: isBoudoir ? PRICING.boudoirStart : PRICING.weddingStart,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: isBoudoir ? PRICING.boudoirStart : PRICING.weddingStart,
      },
      availability: "https://schema.org/InStock",
    },
  };
};

// Review schema — pulls from testimonials.ts. As Amy swaps placeholder
// quotes for real ones, this block automatically updates.
export const reviewSchema = (filter?: "boudoir" | "wedding") => {
  const list = filter
    ? TESTIMONIALS.filter((t) => t.service === filter)
    : TESTIMONIALS;

  return list.map((t: Testimonial) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: t.rating,
      bestRating: 5,
    },
    author: {
      "@type": "Person",
      name: t.author,
    },
    reviewBody: t.body,
    datePublished: t.date,
    itemReviewed: {
      "@type": "Service",
      name: t.service === "boudoir"
        ? "Luxury Boudoir Photography"
        : "Wedding Photography",
    },
  }));
};

// FAQPage schema — auto-built from a Q&A array. Used on /faq and
// inline on each service page where a small FAQ block lives.
export type FaqEntry = { q: string; a: string };

export const faqSchema = (faqs: FaqEntry[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
});

// Breadcrumb schema — used on subpages to clarify hierarchy for crawlers.
export const breadcrumbSchema = (
  trail: { name: string; href: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((step, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: step.name,
    item: `${baseUrl}${step.href}`,
  })),
});

// Photographer / Person schema — Amy as the named entity. This is
// what helps "Amy Eubanks photographer" queries resolve cleanly.
export const personSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${baseUrl}#person`,
  name: "Amy Eubanks",
  jobTitle: "Photographer",
  worksFor: {
    "@type": "LocalBusiness",
    "@id": `${baseUrl}#localbusiness`,
  },
  url: `${baseUrl}/about`,
  sameAs: [SITE.social.instagram, SITE.social.facebook],
});
