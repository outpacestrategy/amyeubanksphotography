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
    q: "How far do you travel for weddings?",
    a: "Anywhere across central and southern Illinois without a travel fee — Effingham, Champaign, Decatur, Springfield, Mattoon, Vandalia, and the towns in between. Destination weddings outside Illinois are quoted on a case-by-case basis.",
  },
  {
    q: "What does a typical wedding package include?",
    a: "Coverage hours scaled to your timeline (most weddings are 8–10 hours), a finished gallery delivered within 4–6 weeks, print-ready and web-ready files for every selected image, and an online gallery your guests and family can view and order from.",
  },
  {
    q: "Do you offer engagement sessions?",
    a: "Yes — engagement sessions are available as an add-on or bundled into larger collections. They're a low-pressure way to get comfortable in front of the camera before the wedding day, and they double as save-the-date imagery.",
  },
  {
    q: "How do you handle the timeline on the day?",
    a: "Calmly. A wedding photographer who panics on the timeline costs you the moments that matter. The first call before booking covers your timeline, the second-to-last call covers the run-of-show, and on the day the priority is keeping you off your phone and in the room.",
  },
  {
    q: "What happens if it rains?",
    a: "We shoot anyway. Rain photos are some of the most striking ones in any wedding gallery. Backup indoor coverage is built into every package, but moving the rain into the frame instead of working against it is almost always the better call.",
  },
  {
    q: "How quickly will we get the gallery?",
    a: "Sneak peeks within the first week so you have something to share. Full edited gallery within 4–6 weeks. Pricing-page photos and any prints/albums you order ship after that.",
  },
];

const includes = [
  "Pre-wedding planning call covering timeline, family list, and getting-ready windows",
  "Coverage scaled to your day (most weddings: 8–10 hours, two photographers on request)",
  "Sneak peeks within the first week post-wedding",
  "Full edited gallery within 4–6 weeks",
  "Online gallery with print store for guests and family",
  "Print-ready and web-ready files for every selected image",
];

export default function Wedding() {
  return (
    <>
      <PageMeta
        title="Wedding Photographer — Central Illinois"
        description="Full-day and elopement wedding photography across central Illinois. Effingham, Champaign, Decatur, Springfield, Mattoon. Coverage built to your timeline."
        path="/wedding"
      />
      <SchemaJsonLd id="wedding-service" data={serviceSchema("wedding")} />
      <SchemaJsonLd id="wedding-faq" data={faqSchema(faqs)} />
      <SchemaJsonLd id="wedding-reviews" data={reviewSchema("wedding")} />
      <SchemaJsonLd
        id="wedding-breadcrumbs"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Wedding", href: "/wedding" },
        ])}
      />

      <PageHero
        eyebrow="Wedding · Central Illinois"
        headline="A gallery that remembers the day the way it actually felt."
        subline="Calm on the timeline. Decisive on the moments that matter. A finished gallery worth showing every relative twice."
        accent="sage"
      />

      {/* Coverage area */}
      <section className="px-6 md:px-10 py-20 md:py-28">
        <div className="mx-auto max-w-6xl grid gap-16 md:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow mb-4">Where we shoot</p>
            <h2 className="font-serif italic text-cream-50 text-4xl md:text-5xl text-balance leading-[1.05]">
              Central Illinois weddings, no travel fee.
            </h2>
            <p className="mt-6 text-cream-200 text-pretty leading-relaxed text-lg max-w-xl">
              Effingham, Champaign, Decatur, Springfield, Mattoon,
              Charleston, Vandalia, and every barn, courthouse, and church
              in between. The studio is in Effingham; the work goes wherever
              the day takes us.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Check My Date
                <ArrowRight size={16} />
              </Link>
              <Link to="/investment" className="btn-ghost">
                See Pricing
              </Link>
            </div>
          </div>

          <ul className="space-y-5">
            {includes.map((line) => (
              <li
                key={line}
                className="flex items-start gap-4 border-b border-cream-300/10 pb-5"
              >
                <span className="mt-1 h-7 w-7 rounded-full bg-sage-300/15 text-sage-300 flex items-center justify-center shrink-0">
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

      {/* Investment teaser */}
      <section className="px-6 md:px-10 py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-sm border border-cream-300/10 bg-ink-700/40 p-10 md:p-14 text-center">
          <p className="eyebrow mb-4">Investment</p>
          <p className="font-serif italic text-cream-50 text-3xl md:text-5xl text-balance leading-[1.1]">
            Wedding collections begin at{" "}
            <span className="text-sage-300">
              ${PRICING.weddingStart.toLocaleString()}
            </span>
            .
          </p>
          <p className="mt-5 text-cream-200 text-lg max-w-2xl mx-auto">
            Coverage scales to your timeline. Custom collections built
            around hours, deliverables, and any add-ons (engagement
            sessions, second shooter, albums) you want included.
          </p>
          <Link to="/investment" className="btn-ghost mt-8">
            See Full Pricing
          </Link>
        </div>
      </section>

      <Testimonials
        filter="wedding"
        heading="What couples remember most"
        eyebrow="Past weddings"
      />

      <InlineFAQ
        heading="The questions couples ask before booking."
        items={faqs}
      />

      <FinalCTA />
    </>
  );
}
