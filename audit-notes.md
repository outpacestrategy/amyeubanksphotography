# Audit-driven build notes

This site was scaffolded as a tangible answer to the audit findings on Amy Eubanks Photography (`/Outpace/potential clients/warm meta leads/2026-04-20_AmyEubanksPhotography/audit.md`). Each major audit issue maps to a specific implementation decision below. Keep this map current as the site evolves.

## Original audit scores (B / 24 of 35)

The 2026-04-29 verification re-audit confirmed:
- Boudoir page DOES have inline `$1,499` pricing (original audit was wrong on this)
- Wedding pricing was JPG-only (still a real problem)
- ~415 homepage images (corrected from 700+ original count)
- All forms route to the same Showit contact (id 143422/269834)

## Audit issue → implementation map

### Issue 1 — Zero social proof on a boudoir + wedding site
- **Implementation:** `src/components/Testimonials.tsx` carousel, fed by `src/lib/testimonials.ts`. Six placeholder entries marked `[Real client] — REPLACE` ready for Amy's 30 real VIP-page quotes.
- **Schema:** `reviewSchema()` in `src/lib/schema.ts` generates per-testimonial Review JSON-LD plus an AggregateRating block on the LocalBusiness schema.
- **Where it appears:** Home (all reviews), Boudoir page (boudoir reviews only), Wedding page (wedding reviews only).

### Issue 2 — Wedding pricing locked in JPG images
- **Implementation:** `/investment` page with four collection tiers as live HTML. Boudoir collections from `$1,499` (matches her live site), wedding collections from `$2,800`. All numbers come from `PRICING` in `src/lib/constants.ts`.
- **Schema:** Each Service schema includes a nested Offer with `priceCurrency`, `price`, and `priceSpecification.minPrice`.
- **AI-readable:** Crawlers and answer engines can extract pricing without OCR.

### Issue 3 — Page title is literal business name
- **Implementation:** `src/components/PageMeta.tsx` sets per-route titles. Pattern: `"{page} | Amy Eubanks Photography"`. Home title leads with "Boudoir & Wedding Photographer — Effingham, IL". Service pages anchor to "Luxury Boudoir Photography — Effingham, IL" and "Wedding Photographer — Central Illinois".
- **Meta description:** Set per page, all under 160 chars.

### Issue 4 — No schema markup of any kind
- **Implementation:** Full schema suite generated in `src/lib/schema.ts`:
  - LocalBusiness (site-wide, includes geo, hours, areaServed, AggregateRating)
  - Person (Amy as the named photographer entity)
  - Service ×2 (Boudoir, Wedding) with priceRange + areaServed
  - Review (auto from testimonials)
  - FAQPage (per-service FAQ + general FAQ page)
  - BreadcrumbList (per subpage)
- **Pattern:** Every page composes the relevant schemas via `<SchemaJsonLd id="..." data={...} />` which auto-cleans up on route change.

### Issue 5 — No visible booking flow
- **Implementation:** `/contact` is a multi-step qualifying quiz that branches on service type:
  - Step 1: pick boudoir or wedding
  - Step 2 boudoir: reason for inquiry. Step 2 wedding: date + venue.
  - Step 3 boudoir: comfort level. Step 3 wedding: coverage hours.
  - Step 4: investment range (boudoir or wedding tiers)
  - Step 5: name, email, phone, message
- **Why:** Boudoir and wedding inquiries ask wildly different questions (audit issue #4 in opportunities). This routes the asks correctly so the consult call starts pre-qualified.

### Bonus — Wedding + boudoir on same conversion flow
- **Implementation:** Separate `/boudoir` and `/wedding` pages with distinct accent colors (blush vs sage), distinct copy registers (trust-heavy vs logistics-heavy), distinct FAQ sets, and distinct CTAs ("Inquire About a Session" vs "Check My Date").

### Bonus — No FAQ
- **Implementation:** Every service page has an inline FAQ block. The `/faq` page covers general questions. Both emit FAQPage schema.

### Bonus — No `llms.txt`
- **Implementation:** `/public/llms.txt` written for AI agents — covers business summary, services, location, coverage area in plain prose for citation extraction.

### Not yet addressed (Phase 2+)
- Calendly integration on `/contact` — currently a static form; payload is `console.log`'d. Wire to Supabase + email notification before launch.
- Real photography — every image slot uses the `image-placeholder` class. Replace with optimized `<img>` tags from Amy's portfolio.
- Blog content — empty blog link is worse than no blog (per audit). Either build a `/blog` route with first 3 pillar posts, or remove the link until content exists.
- Local citations — directory submissions, Google Business Profile cleanup. Phase 3 retainer work.

## Files most worth opening first

- `src/lib/constants.ts` — change once, propagates everywhere
- `src/lib/testimonials.ts` — swap in Amy's real quotes
- `src/lib/schema.ts` — see how all structured data is generated
- `src/pages/Boudoir.tsx` and `src/pages/Wedding.tsx` — main conversion pages
- `src/pages/Contact.tsx` — qualifying quiz
- `src/index.css` — design tokens + animations
