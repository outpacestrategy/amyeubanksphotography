import PageHero from "../components/PageHero";
import InlineFAQ from "../components/InlineFAQ";
import FinalCTA from "../components/FinalCTA";
import PageMeta from "../components/PageMeta";
import SchemaJsonLd from "../components/SchemaJsonLd";
import {
  faqSchema,
  breadcrumbSchema,
  type FaqEntry,
} from "../lib/schema";

const generalFaqs: FaqEntry[] = [
  {
    q: "Where is the studio?",
    a: "The studio is at 505 South Maple Street, Effingham, IL 62401. All boudoir sessions happen here. Most wedding consults start here too, but the wedding day itself happens wherever your day is.",
  },
  {
    q: "How do I book?",
    a: "Use the Inquire page — it's a short questionnaire that takes a few minutes and routes boudoir and wedding inquiries differently so you only answer questions that apply to you. After your inquiry, you'll hear back within one business day.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes, on every collection. Payment plans are offered through Affirm, which lets you break the investment into manageable monthly amounts. Ask about it in your inquiry.",
  },
  {
    q: "How fast is turnaround?",
    a: "Sneak peeks within the first week for both boudoir and weddings. Full edited galleries within 3 weeks for boudoir and 4–6 weeks for weddings. Prints, albums, and any add-ons ship after gallery delivery.",
  },
  {
    q: "Can I see the full portfolio?",
    a: "The Boudoir and Wedding pages each have a curated portfolio. For a deeper look — including past clients who chose to share their galleries — ask in your inquiry and you'll get a private link.",
  },
  {
    q: "Do you photograph men, couples, and families too?",
    a: "Boudoir sessions are for women specifically. Weddings cover couples and the full wedding party, including family. Standalone family or couples sessions outside of weddings are evaluated case-by-case.",
  },
];

export default function FAQ() {
  return (
    <>
      <PageMeta
        title="FAQ — Boudoir & Wedding Photography Questions"
        description="Common questions about booking, pricing, turnaround, payment plans, and the studio. Boudoir, wedding, and general FAQ in one place."
        path="/faq"
      />
      <SchemaJsonLd id="faq-page" data={faqSchema(generalFaqs)} />
      <SchemaJsonLd
        id="faq-breadcrumbs"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ])}
      />

      <PageHero
        eyebrow="FAQ"
        headline="The questions everyone asks first."
        accent="gold"
      />

      <InlineFAQ heading="General questions" items={generalFaqs} />

      <FinalCTA />
    </>
  );
}
