import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FaqEntry } from "../lib/schema";

export default function InlineFAQ({
  heading,
  eyebrow = "Common questions",
  items,
}: {
  heading: string;
  eyebrow?: string;
  items: FaqEntry[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-14">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2 className="font-serif italic text-cream-50 text-4xl md:text-5xl text-balance leading-[1.05]">
            {heading}
          </h2>
        </div>

        <ul className="divide-y divide-cream-300/10 border-t border-cream-300/10">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left group"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-cream-100 text-xl md:text-2xl text-balance leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 h-9 w-9 rounded-full border border-cream-300/30 flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-blush-300 text-ink-900 border-blush-300"
                        : "text-cream-200 group-hover:border-cream-200"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.25, 0.4, 0.25, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-12 text-cream-200 text-pretty leading-relaxed text-lg">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
