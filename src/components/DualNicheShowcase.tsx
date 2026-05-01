import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

interface NicheRow {
  href: string;
  label: string;
  meta?: string;
  cta: string;
  accent: "blush" | "sage";
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
}

const NICHES: ReadonlyArray<NicheRow> = [
  {
    href: "/wedding",
    label: "Wedding",
    cta: "Send Message",
    accent: "sage",
    image: "/gallery/wedding-01.png",
    imageAlt: "Newlyweds walking through downtown Effingham",
    imageSide: "left",
  },
  {
    href: "/boudoir",
    label: "Boudoir",
    meta: "Payment plans available",
    cta: "Click here for Boudoir",
    accent: "blush",
    image: "/gallery/boudoir-services.png",
    imageAlt: "Boudoir portrait on red satin",
    imageSide: "right",
  },
];

export default function DualNicheShowcase() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".niche-row", {
        scrollTrigger: { trigger: ".niche-grid", start: "top 80%" },
        y: 50,
        opacity: 0,
        filter: "blur(6px)",
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-28"
      aria-labelledby="niches-heading"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="max-w-3xl mb-16 md:mb-20">
          <p className="eyebrow mb-4">Two studios under one roof</p>
          <h2
            id="niches-heading"
            className="font-serif italic text-cream-50 text-4xl md:text-6xl text-balance leading-[1.05]"
          >
            Different days. Different rooms. The same care behind the lens.
          </h2>
        </div>
      </div>

      <div className="niche-grid">
        {NICHES.map((niche, idx) => (
          <NicheRowBlock key={niche.href} niche={niche} isLast={idx === NICHES.length - 1} />
        ))}
      </div>
    </section>
  );
}

function NicheRowBlock({ niche, isLast }: { niche: NicheRow; isLast: boolean }) {
  const { href, label, meta, cta, accent, image, imageAlt, imageSide } = niche;
  const accentText = accent === "blush" ? "text-blush-300" : "text-sage-300";
  const accentRing = accent === "blush" ? "border-blush-400/30" : "border-sage-400/30";
  const panelTint =
    accent === "blush"
      ? "bg-[radial-gradient(ellipse_at_30%_50%,rgba(208,153,149,0.10),transparent_70%)]"
      : "bg-[radial-gradient(ellipse_at_70%_50%,rgba(143,160,137,0.10),transparent_70%)]";

  const imageBlock = (
    <div className="relative aspect-[4/5] md:aspect-auto md:h-[640px] overflow-hidden image-placeholder">
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );

  const panelBlock = (
    <Link
      to={href}
      className={`relative flex flex-col items-center justify-center text-center px-8 md:px-16 py-20 md:py-0 md:h-[640px] bg-ink-700/60 ${panelTint} group transition-colors duration-500 hover:bg-ink-700`}
    >
      <p
        className={`font-sans font-medium uppercase tracking-[0.4em] md:tracking-[0.55em] text-cream-50 text-3xl md:text-5xl ${accentText}`}
      >
        {label}
      </p>

      {meta && (
        <p className="mt-8 md:mt-10 eyebrow text-cream-300 max-w-xs">{meta}</p>
      )}

      <span
        className={`mt-10 md:mt-12 inline-block border-b ${accentRing} pb-2 font-sans text-xs md:text-sm uppercase tracking-[0.32em] text-cream-100 group-hover:text-cream-50 group-hover:${accent === "blush" ? "border-blush-300" : "border-sage-300"} transition-colors duration-300`}
      >
        {cta}
      </span>
    </Link>
  );

  return (
    <motion.div
      className={`niche-row grid grid-cols-1 md:grid-cols-2 ${isLast ? "" : "border-b border-cream-300/10"}`}
    >
      {imageSide === "left" ? (
        <>
          {imageBlock}
          {panelBlock}
        </>
      ) : (
        <>
          {panelBlock}
          {imageBlock}
        </>
      )}
    </motion.div>
  );
}
