import Link from "next/link";
import { ARTIST } from "@/lib/site";

/*
 * Shared home/about section blocks — editorial dress, tokens driven by
 * globals.css (dark by default, flipped to vellum inside `.paper-block`).
 *
 * The Process, FAQ, Studio-standards and Next-steps copy below is the
 * VERBATIM A2P 10DLC "established business" wording. Restyle the containers,
 * never the words.
 */

/* ── Portfolio grid (home teaser) ─────────────────────────────────── */

// File numbers on disk: 01, 02, 03, 04, 05, 06, 08, 10..13, 15..18 (zero-padded).
// Extensions vary (.webp / .jpg / .jpeg), so both halves travel together.
const HOME_PORTFOLIO = [
  "tattoo-01.webp",
  "tattoo-02.webp",
  "tattoo-03.webp",
  "tattoo-04.jpg",
  "tattoo-05.jpg",
  "tattoo-06.jpeg",
  "tattoo-08.jpeg",
  "tattoo-10.jpg",
  "tattoo-11.jpg",
  "tattoo-12.jpg",
  "tattoo-13.jpg",
  "tattoo-15.jpg",
  "tattoo-16.jpg",
  "tattoo-17.jpg",
  "tattoo-18.jpg",
].map((f) => `/portfolio/${f}`);

export function PortfolioSection() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-light sm:text-4xl">
            Selected work
          </h2>
          <Link
            href="/portfolio"
            className="text-xs uppercase tracking-[0.22em] opacity-70 transition hover:opacity-100"
            style={{ color: "var(--accent)" }}
          >
            See full portfolio →
          </Link>
        </div>

        <div className="work-grid mt-10">
          {HOME_PORTFOLIO.map((src, i) => (
            <div key={src} className="work-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${ARTIST.name} tattoo work ${i + 1}`}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm" style={{ color: "var(--muted)" }}>
          Recent pieces live on{" "}
          <a
            href={ARTIST.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--accent)" }}
            className="transition hover:brightness-110"
          >
            Instagram ↗
          </a>
        </p>
      </div>
    </section>
  );
}

/* ── Process — 4 steps (VERBATIM A2P) ─────────────────────────────── */

const PROCESS = [
  {
    t: "Share your idea",
    d: "Send the concept through the booking form — placement, approximate size, and any reference images that capture what you have in mind.",
  },
  {
    t: "Consult & design",
    d: "We talk it through, define direction and pricing, and lock a date. You'll see the custom design before the needle ever touches skin.",
  },
  {
    t: "Session day",
    d: "A clean, fully-sterile setup with single-use needles. Come rested and fed — we take the time the piece deserves.",
  },
  {
    t: "Healing & follow-up",
    d: "You leave with clear aftercare instructions, and we check in while the piece heals to make sure it settles perfectly.",
  },
];

const ROMAN = ["I.", "II.", "III.", "IV."];

export function ProcessSection() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl font-light sm:text-4xl">
          The process
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.t}>
              <div
                className="border-t pt-4"
                style={{ borderColor: "var(--hairline)" }}
              >
                <span
                  className="font-display text-2xl italic"
                  style={{ color: "var(--accent)" }}
                >
                  {ROMAN[i]}
                </span>
                <h3 className="mt-3 font-display text-xl font-light">
                  {step.t}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {step.d}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── FAQ — 5 items (VERBATIM A2P) ─────────────────────────────────── */

const FAQ = [
  {
    q: "How do I book a session?",
    a: "Send your idea through the contact form. You'll get a reply within 48 hours with availability, pricing direction, and the next steps to lock your date.",
  },
  {
    q: "Do you require a deposit?",
    a: "Yes — a deposit secures your appointment and is applied to the final price of the piece. Deposit terms are confirmed during the consult.",
  },
  {
    q: "How should I prepare for my appointment?",
    a: "Sleep well, eat beforehand, and stay hydrated. Avoid alcohol and blood thinners for 24 hours before the session, and wear clothing that gives easy access to the placement.",
  },
  {
    q: "Are touch-ups included?",
    a: "Minor touch-ups are assessed once the piece is fully healed — we'll cover the specifics for your design during the consult.",
  },
  {
    q: "What about aftercare?",
    a: "You'll receive step-by-step aftercare instructions after the session, plus a follow-up message while it heals. Questions are always welcome.",
  },
];

export function FaqSection() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-light sm:text-4xl">
          Questions, answered
        </h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="faq rounded-xl border px-5 py-4"
              style={{
                borderColor: "var(--hairline)",
                background: "var(--card)",
              }}
            >
              <summary className="flex items-center justify-between gap-4">
                <span className="font-display text-base">{item.q}</span>
                <span
                  className="faq-icon shrink-0 text-lg"
                  style={{ color: "var(--accent)" }}
                  aria-hidden
                >
                  ＋
                </span>
              </summary>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA banner ─────────────────────────────────────────────────── */

export function CtaBanner() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div
        className="mx-auto flex max-w-5xl flex-col items-start gap-6 rounded-2xl border p-10 sm:flex-row sm:items-center sm:justify-between sm:p-12"
        style={{
          borderColor: "var(--hairline)",
          background: "var(--card)",
        }}
      >
        <h2 className="max-w-lg font-display text-3xl font-light sm:text-4xl">
          Ready to plan your piece?
        </h2>
        <Link
          href="/contact"
          className="shrink-0 rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
          style={{ backgroundColor: "var(--accent)", color: "#1a1816" }}
        >
          Book a consultation
        </Link>
      </div>
    </section>
  );
}

/* ── Studio standards — 4 cells (VERBATIM A2P, About page) ─────── */

const STANDARDS = [
  {
    t: "Licensed practice",
    d: "Certified, health-department compliant studio work.",
  },
  {
    t: "Single-use needles",
    d: "Every needle and cartridge opened sealed, in front of you.",
  },
  {
    t: "Sterile setup",
    d: "Hospital-grade disinfection on every surface, every session.",
  },
  {
    t: "Aftercare support",
    d: "Written instructions plus a healing check-in after your session.",
  },
];

export function StudioStandards() {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl font-light sm:text-4xl">
          Studio standards
        </h2>
        <div className="mt-8 rule-index">
          {STANDARDS.map((s, i) => (
            <div key={s.t} className="rule-row">
              <span className="rule-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-sm font-semibold">{s.t}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── What happens next — 3 steps (VERBATIM A2P, Contact page) ────── */

const NEXT_STEPS = [
  {
    t: "Reply within 48h",
    d: "You hear back with availability and pricing direction.",
  },
  {
    t: "Free consult",
    d: "We scope the design together — size, placement, style.",
  },
  {
    t: "Deposit locks your date",
    d: "Applied to the final price of the piece.",
  },
];

export function NextSteps() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
      {NEXT_STEPS.map((s, i) => (
        <div key={s.t}>
          <span
            className="font-display text-xl"
            style={{ color: "var(--accent)" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-sm font-semibold">{s.t}</h3>
          <p
            className="mt-1 text-sm leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {s.d}
          </p>
        </div>
      ))}
    </div>
  );
}
