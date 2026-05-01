import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Mail, Phone, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import PageMeta from "../components/PageMeta";
import SchemaJsonLd from "../components/SchemaJsonLd";
import { breadcrumbSchema } from "../lib/schema";
import { SITE } from "../lib/constants";

type Service = "boudoir" | "wedding" | null;

type Answers = {
  service: Service;
  // boudoir-specific
  boudoirReason?: string;
  boudoirComfort?: string;
  // wedding-specific
  weddingDate?: string;
  weddingVenue?: string;
  weddingHours?: string;
  // shared
  budget?: string;
  paymentPlan?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

const stepTitles = (service: Service): string[] => {
  if (service === "boudoir") {
    return [
      "Service",
      "What brings you in",
      "Comfort & date",
      "Investment",
      "Contact details",
    ];
  }
  if (service === "wedding") {
    return [
      "Service",
      "Wedding day basics",
      "Coverage",
      "Investment",
      "Contact details",
    ];
  }
  return ["Service", "—", "—", "—", "Contact details"];
};

export default function Contact() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Answers>({ service: null });

  const titles = useMemo(() => stepTitles(answers.service), [answers.service]);
  const totalSteps = titles.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const update = (patch: Partial<Answers>) =>
    setAnswers((s) => ({ ...s, ...patch }));

  const next = () => setStep((s) => Math.min(s + 1, totalSteps - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Real submission target wires to /api/contact (or Supabase) once
    // env keys are set. For now, log the payload and show success.
    console.log("inquiry payload:", answers);
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta
        title="Inquire — Boudoir & Wedding Sessions"
        description="Inquire about a boudoir session or a wedding date. Short qualifying questionnaire, then we'll be in touch within one business day."
        path="/contact"
      />
      <SchemaJsonLd
        id="contact-breadcrumbs"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />

      <PageHero
        eyebrow="Inquire"
        headline="Tell us what you want. We'll do the rest."
        subline="Short questionnaire — three minutes. Boudoir and wedding inquiries route differently, so you only answer the questions that apply to you."
        accent="blush"
      />

      <section className="px-6 md:px-10 pb-16 md:pb-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr]">
          {/* Quiz / form */}
          <div className="rounded-sm border border-cream-300/15 bg-ink-700/40 p-8 md:p-12 min-h-[560px]">
            {submitted ? (
              <Success />
            ) : (
              <>
                <div className="mb-10">
                  <div className="flex items-center justify-between mb-4">
                    <p className="eyebrow">
                      Step {step + 1} of {totalSteps}
                    </p>
                    <p className="eyebrow text-cream-400">
                      {titles[step]}
                    </p>
                  </div>
                  <div className="h-1 w-full bg-cream-300/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blush-300 rounded-full"
                      animate={{ width: `${progress}%` }}
                      transition={{
                        duration: 0.5,
                        ease: [0.25, 0.4, 0.25, 1],
                      }}
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${answers.service ?? "none"}-${step}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.25, 0.4, 0.25, 1],
                    }}
                  >
                    {step === 0 && (
                      <StepServicePicker
                        value={answers.service}
                        onSelect={(service) => {
                          update({ service });
                          next();
                        }}
                      />
                    )}

                    {step === 1 && answers.service === "boudoir" && (
                      <StepChoice
                        title="What's bringing you in?"
                        sub="Just so the planning call gets right to it. Pick the one that fits best."
                        options={[
                          "A milestone (birthday, anniversary, gift to myself)",
                          "I want to feel like myself again",
                          "Gift for my partner",
                          "Wedding or honeymoon images",
                          "Just because — and I've been waiting too long",
                        ]}
                        onSelect={(boudoirReason) => {
                          update({ boudoirReason });
                          next();
                        }}
                      />
                    )}

                    {step === 1 && answers.service === "wedding" && (
                      <StepWeddingBasics
                        date={answers.weddingDate}
                        venue={answers.weddingVenue}
                        onContinue={(weddingDate, weddingVenue) => {
                          update({ weddingDate, weddingVenue });
                          next();
                        }}
                      />
                    )}

                    {step === 2 && answers.service === "boudoir" && (
                      <StepChoice
                        title="How comfortable do you feel today?"
                        sub="No wrong answer. This shapes how the consult goes."
                        options={[
                          "Excited — let's go",
                          "Nervous but committed",
                          "Curious, still on the fence",
                          "Comfort is my biggest worry",
                        ]}
                        onSelect={(boudoirComfort) => {
                          update({ boudoirComfort });
                          next();
                        }}
                      />
                    )}

                    {step === 2 && answers.service === "wedding" && (
                      <StepChoice
                        title="How many hours of coverage?"
                        sub="We can refine this on the call — pick what feels closest."
                        options={[
                          "6 hours (small ceremony / micro wedding)",
                          "8 hours (most weddings)",
                          "10 hours (full day, getting-ready to send-off)",
                          "Elopement (2–4 hours)",
                          "Not sure yet",
                        ]}
                        onSelect={(weddingHours) => {
                          update({ weddingHours });
                          next();
                        }}
                      />
                    )}

                    {step === 3 && (
                      <StepChoice
                        title={
                          answers.service === "boudoir"
                            ? "Which investment range fits?"
                            : "Which wedding investment range fits?"
                        }
                        sub="Doesn't lock you in — payment plans are available across the board."
                        options={
                          answers.service === "boudoir"
                            ? [
                                "$1,499 starter collection",
                                "$2,000–$2,500 (most popular)",
                                "$2,500–$3,500 with album",
                                "$3,500+ luxury collection",
                                "Need to discuss payment plans",
                              ]
                            : [
                                "$2,800 starter coverage",
                                "$3,500–$4,500 (most popular)",
                                "$4,500–$6,000 with album & 2nd shooter",
                                "$6,000+ heirloom coverage",
                                "Need to discuss payment plans",
                              ]
                        }
                        onSelect={(budget) => {
                          update({ budget });
                          next();
                        }}
                      />
                    )}

                    {step === 4 && (
                      <StepContactDetails
                        answers={answers}
                        onChange={update}
                        onSubmit={submit}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {step > 0 && !submitted && (
                  <button
                    onClick={back}
                    className="mt-8 inline-flex items-center gap-2 text-cream-300 hover:text-cream-50 transition-colors text-sm tracking-[0.18em] uppercase"
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                )}
              </>
            )}
          </div>

          {/* Side panel — direct contact info for the impatient */}
          <aside className="space-y-10">
            <div>
              <p className="eyebrow mb-4">Prefer a direct line?</p>
              <p className="font-serif italic text-cream-50 text-3xl text-balance leading-[1.1]">
                Skip the form. Reach out directly.
              </p>
              <p className="mt-4 text-cream-200 text-pretty leading-relaxed">
                The form helps us prep faster, but if you'd rather just
                send a note or call the studio, that works too.
              </p>
            </div>

            <ul className="space-y-5 text-cream-100">
              <li className="flex items-start gap-4">
                <Mail size={18} className="mt-1 text-blush-300 shrink-0" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-blush-300 transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Phone size={18} className="mt-1 text-blush-300 shrink-0" />
                <a
                  href={`tel:${SITE.phone}`}
                  className="hover:text-blush-300 transition-colors"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={18} className="mt-1 text-blush-300 shrink-0" />
                <span>
                  {SITE.address.street}
                  <br />
                  {SITE.address.city}, {SITE.address.region}{" "}
                  {SITE.address.postal}
                </span>
              </li>
            </ul>

            <div className="border-t border-cream-300/10 pt-8">
              <p className="eyebrow mb-3">Response time</p>
              <p className="text-cream-200">
                You'll hear back within one business day, usually faster.
                Studio is closed Sunday and Monday.
              </p>
            </div>

            <div className="border-t border-cream-300/10 pt-8">
              <p className="eyebrow mb-3">Not ready yet?</p>
              <p className="text-cream-200">
                <Link
                  to="/investment"
                  className="text-cream-100 hover:text-blush-300 transition-colors"
                >
                  See investment & collections →
                </Link>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

/* ============================
   Sub-step components
   ============================ */

function StepServicePicker({
  value,
  onSelect,
}: {
  value: Service;
  onSelect: (s: Service) => void;
}) {
  return (
    <div>
      <h3 className="font-serif italic text-cream-50 text-3xl md:text-4xl text-balance leading-[1.1]">
        What are you inquiring about?
      </h3>
      <p className="mt-3 text-cream-300 text-pretty">
        Boudoir and wedding inquiries route to different next steps —
        pick the one that fits.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {([
          {
            id: "boudoir",
            label: "Luxury Boudoir",
            sub: "Studio session for me",
            accent: "blush",
          },
          {
            id: "wedding",
            label: "Wedding",
            sub: "Wedding-day coverage",
            accent: "sage",
          },
        ] as const).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id)}
            className={`group text-left rounded-sm border p-7 transition-all ${
              value === opt.id
                ? "border-cream-100 bg-cream-100/5"
                : "border-cream-300/15 hover:border-cream-300/40 hover:bg-ink-600/30"
            }`}
          >
            <p
              className={`eyebrow mb-2 ${
                opt.accent === "blush" ? "text-blush-300" : "text-sage-300"
              }`}
            >
              {opt.sub}
            </p>
            <p className="font-serif italic text-cream-50 text-2xl text-balance leading-snug">
              {opt.label}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-cream-300 text-sm tracking-[0.18em] uppercase group-hover:text-cream-50 transition-colors">
              Continue
              <ArrowRight size={14} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepChoice({
  title,
  sub,
  options,
  onSelect,
}: {
  title: string;
  sub: string;
  options: string[];
  onSelect: (v: string) => void;
}) {
  return (
    <div>
      <h3 className="font-serif italic text-cream-50 text-3xl md:text-4xl text-balance leading-[1.1]">
        {title}
      </h3>
      <p className="mt-3 text-cream-300 text-pretty">{sub}</p>

      <div className="mt-8 space-y-3">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onSelect(opt)}
            className="w-full text-left rounded-sm border border-cream-300/15 px-6 py-5 text-cream-100 hover:border-blush-300 hover:bg-blush-300/5 transition-all flex items-center justify-between gap-4 group"
          >
            <span className="text-balance leading-snug">{opt}</span>
            <ArrowRight
              size={16}
              className="text-cream-400 group-hover:text-blush-300 group-hover:translate-x-0.5 transition-all shrink-0"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function StepWeddingBasics({
  date,
  venue,
  onContinue,
}: {
  date?: string;
  venue?: string;
  onContinue: (date: string, venue: string) => void;
}) {
  const [d, setD] = useState(date ?? "");
  const [v, setV] = useState(venue ?? "");

  return (
    <div>
      <h3 className="font-serif italic text-cream-50 text-3xl md:text-4xl text-balance leading-[1.1]">
        Wedding day basics.
      </h3>
      <p className="mt-3 text-cream-300 text-pretty">
        Date and venue if you have them. "TBD" is a fine answer too.
      </p>

      <div className="mt-8 grid gap-5">
        <label className="block">
          <span className="eyebrow text-cream-300 mb-2 block">
            Wedding date
          </span>
          <input
            type="date"
            value={d}
            onChange={(e) => setD(e.target.value)}
            className="w-full bg-ink-800 border border-cream-300/20 rounded-sm px-4 py-3 text-cream-100 focus:border-blush-300 focus:outline-none transition-colors"
            inputMode="numeric"
          />
        </label>

        <label className="block">
          <span className="eyebrow text-cream-300 mb-2 block">
            Venue (or "TBD")
          </span>
          <input
            type="text"
            value={v}
            onChange={(e) => setV(e.target.value)}
            placeholder="e.g. The Highland House, Effingham"
            className="w-full bg-ink-800 border border-cream-300/20 rounded-sm px-4 py-3 text-cream-100 placeholder-cream-400/50 focus:border-blush-300 focus:outline-none transition-colors"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={() => onContinue(d, v)}
        disabled={!d || !v}
        className="btn-primary mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

function StepContactDetails({
  answers,
  onChange,
  onSubmit,
}: {
  answers: Answers;
  onChange: (patch: Partial<Answers>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  const valid =
    !!answers.name && !!answers.email && /\S+@\S+\.\S+/.test(answers.email);

  return (
    <form onSubmit={onSubmit}>
      <h3 className="font-serif italic text-cream-50 text-3xl md:text-4xl text-balance leading-[1.1]">
        Last step — how do we reach you?
      </h3>
      <p className="mt-3 text-cream-300 text-pretty">
        We'll respond within one business day with next steps.
      </p>

      <div className="mt-8 grid gap-5">
        <label className="block">
          <span className="eyebrow text-cream-300 mb-2 block">Your name</span>
          <input
            type="text"
            required
            value={answers.name ?? ""}
            onChange={(e) => onChange({ name: e.target.value })}
            className="w-full bg-ink-800 border border-cream-300/20 rounded-sm px-4 py-3 text-cream-100 focus:border-blush-300 focus:outline-none transition-colors"
            autoComplete="name"
          />
        </label>

        <label className="block">
          <span className="eyebrow text-cream-300 mb-2 block">Email</span>
          <input
            type="email"
            required
            value={answers.email ?? ""}
            onChange={(e) => onChange({ email: e.target.value })}
            className="w-full bg-ink-800 border border-cream-300/20 rounded-sm px-4 py-3 text-cream-100 focus:border-blush-300 focus:outline-none transition-colors"
            inputMode="email"
            autoComplete="email"
          />
        </label>

        <label className="block">
          <span className="eyebrow text-cream-300 mb-2 block">
            Phone (optional)
          </span>
          <input
            type="tel"
            value={answers.phone ?? ""}
            onChange={(e) => onChange({ phone: e.target.value })}
            className="w-full bg-ink-800 border border-cream-300/20 rounded-sm px-4 py-3 text-cream-100 focus:border-blush-300 focus:outline-none transition-colors"
            inputMode="tel"
            autoComplete="tel"
          />
        </label>

        <label className="block">
          <span className="eyebrow text-cream-300 mb-2 block">
            Anything else? (optional)
          </span>
          <textarea
            rows={4}
            value={answers.message ?? ""}
            onChange={(e) => onChange({ message: e.target.value })}
            className="w-full bg-ink-800 border border-cream-300/20 rounded-sm px-4 py-3 text-cream-100 focus:border-blush-300 focus:outline-none transition-colors resize-none"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={!valid}
        className="btn-primary mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Send Inquiry
        <ArrowRight size={14} />
      </button>
    </form>
  );
}

function Success() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
      className="text-center py-12"
    >
      <div className="mx-auto mb-7 h-16 w-16 rounded-full bg-blush-300/15 text-blush-300 flex items-center justify-center">
        <Check size={28} />
      </div>
      <h3 className="font-serif italic text-cream-50 text-3xl md:text-5xl text-balance leading-[1.05]">
        Inquiry received.
      </h3>
      <p className="mt-5 text-cream-200 text-lg max-w-md mx-auto text-pretty">
        You'll hear back within one business day with next steps and a
        link to schedule the consult.
      </p>
      <Link to="/" className="btn-ghost mt-9">
        Back to Home
      </Link>
    </motion.div>
  );
}
