import { motion } from "framer-motion";

const GALLERY_IMAGES: ReadonlyArray<{ src: string; alt: string }> = [
  { src: "/gallery/boudoir-01.png", alt: "Boudoir portrait on red velvet" },
  { src: "/gallery/boudoir-02.png", alt: "Boudoir portrait on tufted couch" },
  { src: "/gallery/boudoir-03.png", alt: "Boudoir portrait on red satin" },
  { src: "/gallery/boudoir-04.png", alt: "Editorial boudoir study" },
  { src: "/gallery/boudoir-05.png", alt: "Boudoir portrait on blush fur" },
];

const REPEATS = 2;

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function Hero() {
  const trackImages = Array.from({ length: REPEATS }).flatMap(() => GALLERY_IMAGES);

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
        className="absolute inset-0 overflow-hidden"
      >
        <div className="marquee-track flex h-full w-max gap-3 md:gap-4">
          {trackImages.map((image, idx) => (
            <figure
              key={`${image.src}-${idx}`}
              className="relative h-full aspect-[3/4] flex-shrink-0 overflow-hidden"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={idx < GALLERY_IMAGES.length ? "eager" : "lazy"}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </figure>
          ))}
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-ink-800 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-ink-800 to-transparent z-10" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-900/85 via-ink-900/40 to-transparent z-20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-900/85 via-ink-900/40 to-transparent z-20" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        className="absolute top-28 md:top-32 left-6 md:left-10 right-6 md:right-10 z-30 flex items-center justify-between"
      >
        <span className="eyebrow">Effingham, IL · Central Illinois</span>
        <span className="eyebrow hidden md:inline">Studio &amp; On-Location</span>
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className="absolute bottom-8 md:bottom-12 left-6 md:left-10 right-6 md:right-auto md:max-w-[80%] z-30 font-serif italic text-cream-50 text-balance text-[clamp(36px,7vw,104px)] leading-[0.95] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
      >
        Luxury Wedding <span className="text-blush-300">&amp;</span> Boudoir
      </motion.h1>
    </section>
  );
}
