import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import FinalCTA from "../components/FinalCTA";
import PageMeta from "../components/PageMeta";
import SchemaJsonLd from "../components/SchemaJsonLd";
import {
  serviceSchema,
  breadcrumbSchema,
} from "../lib/schema";
import { PRICING } from "../lib/constants";

type Tier = {
  name: string;
  service: "boudoir" | "wedding";
  price: number;
  priceLabel: string;
  blurb: string;
  includes: string[];
  highlight?: boolean;
  cta: string;
};

const tiers: Tier[] = [
  {
    name: "The Studio Session",
    service: "boudoir",
    price: PRICING.boudoirStart,
    priceLabel: `Starting at $${PRICING.boudoirStart.toLocaleString()}`,
    blurb:
      "The starting point. Full studio session with hair, makeup, and a curated digital gallery.",
    includes: [
      "Pre-session planning call",
      "Professional hair and makeup",
      "Studio session, full creative direction",
      "Curated digital gallery",
      `${PRICING.paymentPlanProvider} payment plans available`,
    ],
    cta: "Inquire About Boudoir",
  },
  {
    name: "The Signature Boudoir",
    service: "boudoir",
    price: 2400,
    priceLabel: "From $2,400",
    blurb:
      "What most clients book. Studio session, hair and makeup, finished gallery, and a luxury fine-art album you'll keep forever.",
    includes: [
      "Everything in The Studio Session",
      "Extended session time, multiple looks",
      "Luxury fine-art album (10x10, 20 spreads)",
      "Curated print collection (8 finished prints)",
      `${PRICING.paymentPlanProvider} payment plans available`,
    ],
    highlight: true,
    cta: "Inquire About Boudoir",
  },
  {
    name: "The Wedding Day",
    service: "wedding",
    price: PRICING.weddingStart,
    priceLabel: `Starting at $${PRICING.weddingStart.toLocaleString()}`,
    blurb:
      "Most weddings. Full-day coverage built around your timeline, finished within 4–6 weeks.",
    includes: [
      "Pre-wedding planning calls (2)",
      "8 hours of coverage on the day",
      "Sneak peeks within first week",
      "Full edited gallery within 4–6 weeks",
      "Online gallery with print store for guests",
    ],
    cta: "Check My Wedding Date",
  },
  {
    name: "The Heirloom Wedding",
    service: "wedding",
    price: 4800,
    priceLabel: "From $4,800",
    blurb:
      "Larger weddings, longer days, two photographers, and a finished album to anchor the gallery.",
    includes: [
      "Everything in The Wedding Day",
      "10 hours of coverage, second photographer",
      "Engagement session included",
      "Heirloom wedding album (12x12, 30 spreads)",
      "Print collection for parents (matching mini albums)",
    ],
    cta: "Check My Wedding Date",
  },
];

export default function Investment() {
  return (
    <>
      <PageMeta
        title="Investment — Boudoir & Wedding Pricing"
        description={`Boudoir collections begin at $${PRICING.boudoirStart.toLocaleString()}; wedding coverage begins at $${PRICING.weddingStart.toLocaleString()}. Inline pricing, payment plans through ${PRICING.paymentPlanProvider}.`}
        path="/investment"
      />
      <SchemaJsonLd
        id="investment-services"
        data={[serviceSchema("boudoir"), serviceSchema("wedding")]}
      />
      <SchemaJsonLd
        id="investment-breadcrumbs"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Investment", href: "/investment" },
        ])}
      />

      <PageHero
        eyebrow="Investment"
        headline="Real numbers, on the page where you can find them."
        subline="No hidden price guides. No emailed PDFs. The starting investment is here, every collection is here, and payment plans are available across the board."
        accent="gold"
      />

      <section className="px-6 md:px-10 pb-12 md:pb-16">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.08,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className={`relative rounded-sm border p-10 md:p-12 transition-colors ${
                tier.highlight
                  ? "border-blush-300/40 bg-blush-300/5"
                  : "border-cream-300/15 bg-ink-700/30"
              }`}
            >
              {tier.highlight && (
                <span className="absolute top-6 right-6 eyebrow text-blush-300">
                  Most booked
                </span>
              )}
              <p
                className={`eyebrow mb-3 ${
                  tier.service === "boudoir" ? "text-blush-300" : "text-sage-300"
                }`}
              >
                {tier.service === "boudoir" ? "Boudoir" : "Wedding"}
              </p>
              <h3 className="font-serif italic text-cream-50 text-3xl md:text-4xl text-balance leading-[1.05]">
                {tier.name}
              </h3>
              <p className="mt-4 font-serif text-cream-100 text-2xl md:text-3xl">
                {tier.priceLabel}
              </p>
              <p className="mt-4 text-cream-200 text-pretty leading-relaxed">
                {tier.blurb}
              </p>

              <ul className="mt-7 space-y-3">
                {tier.includes.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span
                      className={`mt-1 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                        tier.service === "boudoir"
                          ? "bg-blush-300/15 text-blush-300"
                          : "bg-sage-300/15 text-sage-300"
                      }`}
                    >
                      <Check size={11} />
                    </span>
                    <span className="text-cream-100 leading-snug">{line}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn-ghost mt-9">
                {tier.cta}
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Payment plan note */}
      <section className="px-6 md:px-10 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">Payment Plans</p>
          <p className="font-serif italic text-cream-50 text-2xl md:text-4xl text-balance leading-snug">
            Every collection can be split into monthly payments through{" "}
            {PRICING.paymentPlanProvider}.
          </p>
          <p className="mt-5 text-cream-300 text-lg max-w-2xl mx-auto">
            If your favorite collection is the right one, the timing should
            work too. Ask about it in your inquiry — it's available on every
            tier above.
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
