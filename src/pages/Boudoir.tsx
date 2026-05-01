import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Testimonials from "../components/Testimonials";
import InlineFAQ from "../components/InlineFAQ";
import FinalCTA from "../components/FinalCTA";
import PageMeta from "../components/PageMeta";
import SchemaJsonLd from "../components/SchemaJsonLd";
import {
  serviceSchema,
  reviewSchema,
  faqSchema,
  breadcrumbSchema,
  type FaqEntry,
} from "../lib/schema";
import { PRICING } from "../lib/constants";

const faqs: FaqEntry[] = [
  {
    q: "I've never done anything like this. Will I feel awkward?",
    a: "Most clients walk in nervous and walk out laughing. Direction is constant — you'll never be standing there wondering what to do with your hands. The studio is private, the team is small, and your comfort drives the entire pace of the session.",
  },
  {
    q: "Is hair and makeup included?",
    a: "Professional hair and makeup is offered for every session, done in-studio before we shoot. It's the single biggest reason clients say they felt camera-ready — and it's bundled into the experience for most collections.",
  },
  {
    q: "What do I wear?",
    a: "You'll get a wardrobe guide as soon as you book, with recommendations for body type, vibe, and color story. Outfits range from a great pair of jeans to lingerie to a sheet — your choice. We also have a small studio wardrobe to pull from.",
  },
  {
    q: "How private is the gallery?",
    a: "Galleries are password-protected and yours alone. Nothing is published, posted, or shared without your written permission. Some clients release a few favorites for the public portfolio; most don't, and that's the default.",
  },
  {
    q: "How much does a luxury boudoir session cost?",
    a: `Luxury boudoir collections begin at $${PRICING.boudoirStart.toLocaleString()}, with most clients investing $${PRICING.boudoirTypical.toLocaleString()}+ once prints, albums, and digitals are included. Payment plans through ${PRICING.paymentPlanProvider} are available so you can break the investment into manageable monthly amounts.`,
  },
  {
    q: "How far in advance should I book?",
    a: "Boudoir sessions typically book 4–8 weeks in advance, sometimes longer for special dates (birthdays, anniversaries, gifts for a partner). The earlier you reach out, the more session date flexibility you'll have.",
  },
];

const includes = [
  "Pre-session planning call to walk through wardrobe, vibe, and what to expect",
  "Professional hair and makeup at the studio",
  "Private studio session with full creative direction",
  "Same-week sneak peeks; full edited gallery in 3 weeks",
  "Print-ready and web-ready files for selected images",
  `${PRICING.paymentPlanProvider} payment plans on collections of any size`,
];

export default function Boudoir() {
  return (
    <>
      <PageMeta
        title="Luxury Boudoir Photography — Effingham, IL"
        description="Studio boudoir sessions for women in Effingham and central Illinois. Hair, makeup, and creative direction included. Collections begin at $1,499 with Affirm payment plans."
        path="/boudoir"
      />
      <SchemaJsonLd id="boudoir-service" data={serviceSchema("boudoir")} />
      <SchemaJsonLd id="boudoir-faq" data={faqSchema(faqs)} />
      <SchemaJsonLd id="boudoir-reviews" data={reviewSchema("boudoir")} />
      <SchemaJsonLd
        id="boudoir-breadcrumbs"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Boudoir", href: "/boudoir" },
        ])}
      />

      <PageHero
        eyebrow="Luxury Boudoir · Effingham, IL"
        headline="See yourself the way the camera does."
        subline="Private studio sessions for women who are tired of waiting until they feel ready. We don't wait. We just shoot."
        accent="blush"
      />

      {/* What's included */}
      <section className="px-6 md:px-10 py-20 md:py-28">
        <div className="mx-auto max-w-6xl grid gap-16 md:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow mb-4">The session, fully held</p>
            <h2 className="font-serif italic text-cream-50 text-4xl md:text-5xl text-balance leading-[1.05]">
              Everything is taken care of before you arrive.
            </h2>
            <p className="mt-6 text-cream-200 text-pretty leading-relaxed text-lg max-w-xl">
              Boudoir is a trust purchase. The room has to feel safe before
              the photos can feel honest. That's why every collection is
              built around removing decisions, smoothing the timeline, and
              letting you focus on showing up.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Inquire About a Session
                <ArrowRight size={16} />
              </Link>
              <Link to="/investment" className="btn-ghost">
                See Investment
              </Link>
            </div>
          </div>

          <ul className="space-y-5">
            {includes.map((line) => (
              <li
                key={line}
                className="flex items-start gap-4 border-b border-cream-300/10 pb-5"
              >
                <span className="mt-1 h-7 w-7 rounded-full bg-blush-300/15 text-blush-300 flex items-center justify-center shrink-0">
                  <Check size={14} />
                </span>
                <span className="text-cream-100 text-lg leading-snug text-pretty">
                  {line}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Investment teaser strip */}
      <section className="px-6 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-sm border border-cream-300/10 bg-ink-700/40 p-10 md:p-14 text-center">
          <p className="eyebrow mb-4">Investment</p>
          <p className="font-serif italic text-cream-50 text-3xl md:text-5xl text-balance leading-[1.1]">
            Luxury boudoir collections begin at{" "}
            <span className="text-blush-300">
              ${PRICING.boudoirStart.toLocaleString()}
            </span>
            .
          </p>
          <p className="mt-5 text-cream-200 text-lg max-w-2xl mx-auto">
            Most clients invest ${PRICING.boudoirTypical.toLocaleString()}+
            once prints, albums, and digitals are included. Payment plans
            through {PRICING.paymentPlanProvider} are available on every
            collection.
          </p>
          <Link to="/investment" className="btn-ghost mt-8">
            See Full Pricing
          </Link>
        </div>
      </section>

      <Testimonials
        filter="boudoir"
        heading="The transformation, in their own words"
        eyebrow="Past clients"
      />

      <InlineFAQ
        heading="The questions every boudoir client asks first."
        items={faqs}
      />

      <FinalCTA />
    </>
  );
}
