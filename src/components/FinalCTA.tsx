import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      className="relative px-6 md:px-10 py-28 md:py-40 overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(208,153,149,0.18),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_80%,rgba(201,168,106,0.10),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.1, ease: [0.25, 0.4, 0.25, 1] }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <p className="eyebrow mb-6">Booking now</p>
        <h2
          id="final-cta-heading"
          className="font-serif italic text-cream-50 text-balance text-[clamp(44px,7vw,108px)] leading-[1.02]"
        >
          Do the photoshoot.
        </h2>
        <p className="mt-8 font-serif text-cream-200 italic text-xl md:text-2xl text-balance max-w-2xl mx-auto leading-snug">
          The version of yourself you keep meaning to honor doesn't get any
          younger. Three minutes to inquire. Months of looking at the
          gallery.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
          <Link to="/contact" className="btn-primary">
            Begin Your Session
            <ArrowRight size={16} />
          </Link>
          <Link to="/investment" className="btn-ghost">
            See Investment
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
