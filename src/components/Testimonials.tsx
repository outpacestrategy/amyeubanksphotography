import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS, type Testimonial } from "../lib/testimonials";

export default function Testimonials({
  filter,
  heading = "What clients say",
  eyebrow = "Social Proof",
}: {
  filter?: "boudoir" | "wedding";
  heading?: string;
  eyebrow?: string;
}) {
  const list: Testimonial[] = filter
    ? TESTIMONIALS.filter((t) => t.service === filter)
    : TESTIMONIALS;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (paused || list.length <= 1) return;
    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
    }, 6500);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, list.length]);

  if (list.length === 0) return null;

  const active = list[index];

  return (
    <section
      className="relative px-6 md:px-10 py-28 md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h2 className="font-serif italic text-cream-50 text-4xl md:text-6xl text-balance leading-[1.05]">
          {heading}
        </h2>

        <div className="relative mt-16 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
              transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
              className="absolute inset-0 flex flex-col items-center"
            >
              <Quote
                size={36}
                className="text-blush-400/70 mb-6"
                aria-hidden="true"
              />
              <blockquote className="font-serif text-2xl md:text-3xl text-cream-100 italic text-balance leading-snug max-w-3xl">
                &ldquo;{active.body}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-2">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-gold-400 text-gold-400"
                  />
                ))}
              </div>
              <p className="mt-5 text-cream-300 text-sm tracking-[0.18em] uppercase">
                {active.author}
                {active.location ? ` · ${active.location}` : ""}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            aria-label="Previous testimonial"
            onClick={() =>
              setIndex((i) => (i - 1 + list.length) % list.length)
            }
            className="h-10 w-10 rounded-full border border-cream-300/30 text-cream-200 hover:bg-cream-100 hover:text-ink-900 transition-colors flex items-center justify-center"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2.5" role="tablist">
            {list.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-blush-300"
                    : "w-1.5 bg-cream-300/30 hover:bg-cream-300/60"
                }`}
              />
            ))}
          </div>

          <button
            aria-label="Next testimonial"
            onClick={() => setIndex((i) => (i + 1) % list.length)}
            className="h-10 w-10 rounded-full border border-cream-300/30 text-cream-200 hover:bg-cream-100 hover:text-ink-900 transition-colors flex items-center justify-center"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
