import type { Metadata } from "next";
import Link from "next/link";
import { ARTIST } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio — Julian Morales",
  description:
    "Selected black & gray realism tattoo work by Julian Morales — portraits, religious imagery, and memorial pieces.",
};

/**
 * Portfolio — the full grid. Same `.work-grid` hierarchy pattern as the home
 * teaser, extended to all 15 pieces.
 */
const PORTFOLIO = [
  "/portfolio/tattoo-01.webp",
  "/portfolio/tattoo-02.webp",
  "/portfolio/tattoo-03.webp",
  "/portfolio/tattoo-04.jpg",
  "/portfolio/tattoo-05.jpg",
  "/portfolio/tattoo-06.jpeg",
  "/portfolio/tattoo-08.jpeg",
  "/portfolio/tattoo-10.jpg",
  "/portfolio/tattoo-11.jpg",
  "/portfolio/tattoo-12.jpg",
  "/portfolio/tattoo-13.jpg",
  "/portfolio/tattoo-15.jpg",
  "/portfolio/tattoo-16.jpg",
  "/portfolio/tattoo-17.jpg",
  "/portfolio/tattoo-18.jpg",
];

export default function PortfolioPage() {
  return (
    <main className="relative">
      <section className="px-5 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Selected work</p>
          <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="font-display text-5xl font-light leading-[1.02] sm:text-6xl">
              Portfolio
            </h1>
            <p
              className="max-w-sm text-sm leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Black &amp; gray realism — portraits, religious imagery, and
              memorial pieces. Recent work also lives on{" "}
              <a
                href={ARTIST.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)" }}
                className="transition hover:brightness-110"
              >
                Instagram ↗
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="work-grid">
            {PORTFOLIO.map((src, i) => (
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
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div
          className="mx-auto flex max-w-5xl flex-col items-start gap-6 rounded-2xl border p-10 sm:flex-row sm:items-center sm:justify-between sm:p-12"
          style={{
            borderColor: "var(--hairline)",
            background: "var(--card)",
          }}
        >
          <h2 className="max-w-lg font-display text-3xl font-light sm:text-4xl">
            Have a piece in mind?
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
    </main>
  );
}
