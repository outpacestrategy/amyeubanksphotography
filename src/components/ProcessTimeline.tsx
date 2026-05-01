import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const steps = [
  {
    n: "01",
    label: "The Inquiry",
    body: "Tell us a little about what you want and when you want it. The intake quiz routes boudoir and wedding asks differently — you only answer the questions that apply to you.",
  },
  {
    n: "02",
    label: "The Consult",
    body: "A quick call (or DM, if that's your style) to nail down date, vibe, comfort level, and the questions you didn't know to ask. No pressure, no script.",
  },
  {
    n: "03",
    label: "The Session",
    body: "Hair and makeup at the studio for boudoir, full-day timeline coverage for weddings. You arrive nervous; you leave laughing. Both happen on schedule.",
  },
  {
    n: "04",
    label: "The Reveal",
    body: "A finished, fully-edited gallery delivered fast — usually inside three weeks. Print-ready files, web-ready files, and a quiet moment to see yourself the way the camera saw you.",
  },
];

export default function ProcessTimeline() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".step-row", {
        scrollTrigger: {
          trigger: ".steps-list",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        filter: "blur(6px)",
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(".steps-line", {
        scrollTrigger: {
          trigger: ".steps-list",
          start: "top 80%",
        },
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.6,
        ease: "power2.out",
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-10 py-28 md:py-36"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl mb-16">
          <p className="eyebrow mb-4">How it works</p>
          <h2
            id="process-heading"
            className="font-serif italic text-cream-50 text-4xl md:text-6xl text-balance leading-[1.05]"
          >
            From inquiry to gallery, no chaos.
          </h2>
        </div>

        <div className="steps-list relative grid gap-12 md:grid-cols-[120px_1fr] md:gap-x-16">
          {steps.map((s) => (
            <div key={s.n} className="step-row contents">
              <div className="relative">
                <p className="font-script text-blush-300 text-5xl md:text-6xl">
                  {s.n}
                </p>
              </div>
              <div className="border-l border-cream-300/15 pl-8 -ml-8 md:ml-0 md:pl-0 md:border-0">
                <p className="eyebrow mb-3 text-cream-200">{s.label}</p>
                <p className="font-serif text-cream-100 text-xl md:text-2xl text-balance leading-snug max-w-2xl">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
