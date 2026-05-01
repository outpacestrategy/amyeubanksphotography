# CLAUDE.md — Amy Eubanks Photography

Project-specific conventions for future Claude sessions on this codebase. These take precedence over the create-website skill defaults where they conflict.

## Stack — actual

- Vite + React 19, TypeScript strict
- Tailwind v4 via `@tailwindcss/vite` (NOT v3, NOT PostCSS)
- React Router 7 (SPA, not Next.js)
- GSAP 3 + ScrollTrigger via `@gsap/react` `useGSAP`
- Framer Motion 11
- No Supabase wired yet — `/contact` form currently logs payload; wire to Supabase or `/api/contact` in Phase 2

## Voice & content rules

- Amy's existing brand voice is sacred. The lines `BRAND_LINES.headline = "Do the photoshoot."` and `BRAND_LINES.subline = "That transformation is why I do this."` and `BRAND_LINES.mission = "Helping women see the beauty that is in themselves again."` come from her live site and must NOT be rewritten.
- Don't add motivational marketing fluff anywhere. Amy's voice is plain and direct. Keep new copy in that register.

## Design rules

- Dark editorial palette only. Backgrounds: `--ink-800` and `--ink-900`. Text: `--cream-100`, `--cream-200`. Accents: `--blush-300/400` (boudoir), `--sage-300/400` (wedding), `--gold-400` (investment).
- Typography: Cormorant Garamond italic for display headings. Inter for UI/body. Delius script as a signature flourish (not for body text).
- Subtle film-grain overlay is a body `::before`. Don't remove it.
- No emoji icons. Lucide React only.
- Image placeholders use the `.image-placeholder` class — when real photography arrives, replace divs with `<img>` tags.

## Schema

All JSON-LD comes from `src/lib/schema.ts` generators. NEVER write inline JSON-LD strings. The `<SchemaJsonLd id="..." data={...} />` component handles head injection + cleanup on unmount.

## Source of truth

- `src/lib/constants.ts` — site name, address, hours, phone, email, social, pricing, brand lines. Edit here once and it propagates.
- `src/lib/testimonials.ts` — testimonial array. Schema regenerates from this automatically. Replace placeholders with Amy's real VIP-page quotes before launch.

## Routing

SPA with React Router. New pages go in `src/pages/` and get registered in `src/main.tsx`. Always wrap with `<Layout />` so Nav, Footer, scroll-to-top, and site-wide schema apply.
