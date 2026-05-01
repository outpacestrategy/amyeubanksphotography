import PageHero from "../components/PageHero";
import FinalCTA from "../components/FinalCTA";
import PageMeta from "../components/PageMeta";
import SchemaJsonLd from "../components/SchemaJsonLd";
import { breadcrumbSchema } from "../lib/schema";

export default function About() {
  return (
    <>
      <PageMeta
        title="About Amy"
        description="Amy Eubanks is a luxury boudoir and wedding photographer based at 505 South Maple Street in Effingham, Illinois, serving central and southern Illinois."
        path="/about"
      />
      <SchemaJsonLd
        id="about-breadcrumbs"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About"
        headline="The story behind the lens."
        accent="blush"
      />

      <section className="px-6 md:px-10 py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-8">
          <p className="font-serif italic text-cream-100 text-2xl md:text-3xl text-balance leading-snug">
            "I started this studio because I was tired of women apologizing
            for being in the room."
          </p>

          <p className="text-cream-200 text-lg leading-relaxed text-pretty">
            Amy Eubanks Photography is a solo studio in Effingham, Illinois,
            built around two complementary kinds of work: luxury boudoir
            sessions for women who are ready to see themselves differently,
            and full-service wedding coverage for couples across central
            Illinois. The studio sits at 505 South Maple Street, which is
            where every boudoir session happens and where most wedding
            consults start.
          </p>

          <p className="text-cream-200 text-lg leading-relaxed text-pretty">
            My approach is the same in both rooms: pay attention, hold the
            room, and bring back something honest. Boudoir is a trust
            purchase — most clients walk in nervous and leave laughing —
            and weddings are a logistics-and-emotion job — the timeline
            stays calm so the moments can stay loud. Either way, you should
            feel safer and more seen at the end of the day than you did at
            the beginning.
          </p>

          <p className="text-cream-200 text-lg leading-relaxed text-pretty">
            If that sounds like the kind of room you want to be in, I'd
            love to hear about your day or your session.
          </p>

          <p className="font-script text-blush-300 text-4xl">— Amy</p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
