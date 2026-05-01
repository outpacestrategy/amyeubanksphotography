import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { BRAND_LINES } from "../lib/constants";

/**
 * Frames Amy's mission line as a full-section manifesto. Audit flagged
 * her brand voice as the strongest asset on the original site — this
 * section gives that voice the spotlight it earned.
 */
export default function BrandManifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        gsap.from(".manifesto-eyebrow", {
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
          y: 20,
          opacity: 0,
          duration: 0.8,
        });
        gsap.from(".manifesto-line", {
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
          y: 40,
          opacity: 0,
          filter: "blur(8px)",
          duration: 1.2,
          stagger: 0.18,
          ease: "power3.out",
        });
      }, ref);
      return () => ctx.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-10 py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(208,153,149,0.08),transparent_70%)]" />

      <div className="relative mx-auto max-w-5xl text-center">
        <p className="manifesto-eyebrow eyebrow mb-8">In Amy's words</p>

        <p className="manifesto-line font-serif italic text-cream-100 text-balance text-[clamp(28px,4vw,52px)] leading-[1.1] mb-4">
          {BRAND_LINES.headline}
        </p>

        <p className="manifesto-line font-serif italic text-cream-200 text-balance text-[clamp(20px,2.4vw,28px)] leading-snug max-w-2xl mx-auto mb-12">
          {BRAND_LINES.subline}
        </p>

        <p className="manifesto-line font-serif italic text-cream-50 text-balance text-[clamp(36px,6vw,88px)] leading-[1.05]">
          {BRAND_LINES.mission}
        </p>

        <div className="manifesto-line mt-12 max-w-3xl mx-auto">
          <p className="font-serif italic text-cream-200 text-xl md:text-2xl leading-relaxed text-balance">
            "I work with women who are tired of waiting until they feel ready,
            and with couples who want their wedding day remembered the way it
            actually felt — not the way it photographed. Either way, the work
            is the same: pay attention, hold the room, and bring back
            something honest."
          </p>
          <p className="mt-8 font-script text-blush-300 text-3xl">— Amy</p>
        </div>
      </div>
    </section>
  );
}
