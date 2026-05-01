# Amy Eubanks Photography — Site

Spec-built proposal site for Amy Eubanks Photography (Effingham, IL — luxury boudoir + wedding). Built by Outpace Strategy Group as a tangible answer to the audit findings from `/Outpace/potential clients/warm meta leads/2026-04-20_AmyEubanksPhotography/audit.md`.

## Stack

- Vite + React 19
- TypeScript (strict)
- Tailwind v4 (via `@tailwindcss/vite`)
- React Router 7
- GSAP 3 + ScrollTrigger (via `@gsap/react` `useGSAP`)
- Framer Motion 11
- Lucide React icons

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Build

```bash
npm run build       # tsc -b && vite build → dist/
npm run preview     # serve the built dist/
```

## Routes

| Route | Purpose |
|---|---|
| `/` | Home — hero, dual-niche showcase, manifesto, testimonials, process, CTA |
| `/boudoir` | Boudoir service page — what's included, investment teaser, FAQ, reviews |
| `/wedding` | Wedding service page — coverage area, what's included, investment teaser, FAQ, reviews |
| `/investment` | Inline pricing for all collections (replaces the JPG-pricing pattern) |
| `/about` | About Amy |
| `/faq` | General FAQ |
| `/contact` | Multi-step qualifying inquiry quiz (boudoir vs wedding paths) |

## What this site fixes from the audit

| Audit issue | Fix |
|---|---|
| Zero social proof | Testimonial component with placeholder structure ready for Amy's 30 VIP-page quotes; Review schema auto-built |
| Wedding pricing in JPGs | `/investment` page with inline pricing + Offer/Service schema |
| Title tag = literal business name | Per-page titles anchored to "Effingham boudoir photographer" / "central Illinois wedding photographer" |
| No schema markup | LocalBusiness, Service (×2), Person, Review, FAQPage, BreadcrumbList — all generated from `src/lib/schema.ts` |
| No booking flow | Multi-step qualifying quiz at `/contact` that routes boudoir vs wedding asks differently |
| Wedding + boudoir share one funnel | Separate `/boudoir` and `/wedding` pages with distinct copy, FAQ, accent colors, and CTAs |
| No `llms.txt`, `robots.txt`, sitemap | All present in `/public` |

## Replacing placeholder content before launch

1. **Testimonials:** edit `src/lib/testimonials.ts`. Six placeholders today; swap in Amy's real 30 from the VIP page. Schema regenerates automatically.
2. **Photography:** all hero/section image slots use the `image-placeholder` class. Replace with `<img>` tags pointing at real images in `/public`.
3. **Studio details:** verify `src/lib/constants.ts` (address, hours, phone, social URLs).
4. **Pricing:** edit `PRICING` in `src/lib/constants.ts` if collection numbers shift.

## Environment variables

See `.env.local.example`. Only required if Supabase admin/CRM gets enabled in a later phase.

## Project conventions

- One source of truth for content: `src/lib/constants.ts` and `src/lib/testimonials.ts`. Don't hardcode prices, addresses, or quotes anywhere else.
- Schema is always built through `src/lib/schema.ts` generators — never write JSON-LD strings inline.
- Animation system: GSAP for scroll-triggered section reveals, Framer Motion for component-level interactions. Don't mix on the same DOM element.
- Dark editorial palette only — no bright tech-style gradients. Colors live in `src/index.css` `:root` and the Tailwind `@theme` block.
