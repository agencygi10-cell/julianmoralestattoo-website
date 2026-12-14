import { ARTIST } from "@/lib/site";

/**
 * Four facts, on one line, so the home has at least one piece of proof above
 * the fold. Mirrors ezequielhernandezart.com/components/home/ProofStrip.tsx
 * with Julian's real numbers from lib/site.ts.
 */
const STATS = [
  { value: ARTIST.stats.yearsExperience, label: "years tattooing" },
  { value: ARTIST.stats.healedPieces, label: "healed pieces" },
  { value: "Black & Gray", label: "specialty" },
  { value: "EN · ES", label: "bilingual" },
];

export default function ProofStrip() {
  return (
    <section
      className="relative z-10 border-y px-5 py-8 sm:px-8 sm:py-10"
      style={{ borderColor: "var(--hairline)" }}
      aria-label="Credentials"
    >
      <div className="proof-strip mx-auto max-w-6xl">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="proof-value">{stat.value}</p>
            <p className="proof-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
