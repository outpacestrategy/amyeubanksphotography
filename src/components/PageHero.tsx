import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Internal page hero — taller than a typical banner so the
 * editorial weight matches the homepage hero, but doesn't overwhelm.
 */
export default function PageHero({
  eyebrow,
  headline,
  subline,
  accent = "blush",
}: {
  eyebrow: string;
  headline: string;
  subline?: string;
  accent?: "blush" | "sage" | "gold";
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 500], [0, 80]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".ph-eyebrow", {
        opacity: 0,
        y: 16,
        filter: "blur(6px)",
        duration: 0.8,
      })
        .from(
          ".ph-headline",
          {
            opacity: 0,
            y: 30,
            filter: "blur(10px)",
            duration: 1.1,
          },
          "-=0.5",
        )
        .from(
          ".ph-subline",
          {
            opacity: 0,
            y: 20,
            filter: "blur(6px)",
            duration: 0.8,
          },
          "-=0.6",
        );
    },
    { scope: ref },
  );

  const accentMap = {
    blush:
      "bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(208,153,149,0.20),transparent_70%)]",
    sage:
      "bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(143,160,137,0.18),transparent_70%)]",
    gold:
      "bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(201,168,106,0.18),transparent_70%)]",
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-40 pb-20 md:pt-52 md:pb-28 px-6 md:px-10"
    >
      <motion.div
        style={{ y: yImage }}
        className="absolute inset-0 image-placeholder z-0"
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 ${accentMap[accent]} z-[1]`}
        aria-hidden="true"
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-ink-900/60 via-transparent to-ink-900/85" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="ph-eyebrow eyebrow mb-6">{eyebrow}</p>
        <h1 className="ph-headline font-serif italic text-cream-50 text-balance text-[clamp(44px,8vw,116px)] leading-[1.02] max-w-5xl">
          {headline}
        </h1>
        {subline && (
          <p className="ph-subline mt-7 max-w-2xl font-serif italic text-cream-200 text-xl md:text-2xl text-balance leading-snug">
            {subline}
          </p>
        )}
      </div>
    </section>
  );
}
