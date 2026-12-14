import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ARTIST } from "@/lib/site";
import { StudioStandards } from "@/components/sections";

export const metadata: Metadata = {
  title: "About — Julian Morales",
  description:
    "About Julian Morales — black & gray realism tattoo artist in San José, California. Portraits, religious imagery, memorial pieces.",
};

/**
 * About — bio and ledger on the left, full portrait on the right, then the
 * "The work" ruled index and Studio standards. Copy style mirrors the home;
 * A2P studio-standards wording is VERBATIM.
 */
export default function AboutPage() {
  return (
    <main className="relative">
      {/* Intro band */}
      <section className="px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">About the artist</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-light leading-[1.02] sm:text-6xl">
            A quiet, exacting hand for{" "}
            <span style={{ color: "var(--accent)" }}>black &amp; gray</span>.
          </h1>
        </div>
      </section>

      {/* Bio + portrait */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div
              className="space-y-5 text-base leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              <p>
                I&apos;m Julian Morales — a black &amp; gray realism tattoo artist
                based in <span className="text-white">{ARTIST.location}</span>.
                I build pieces the slow way: portraits, religious imagery and
                memorial work, drawn and shaded so they read clearly from
                across a room and hold up ten years from now.
              </p>
              <p>
                My studio is private and by appointment. Every design is
                custom and shown to you before the needle touches skin. We
                take the time the piece deserves — rushed work ages badly.
              </p>
              <p>
                If you are planning a tribute, a devotional piece, or a
                full-sleeve composition, start with the booking form and
                we&apos;ll scope it together — size, placement, timeline. English
                and Spanish, both welcome.
              </p>
            </div>

            {/* Ledger */}
            <div className="ledger ledger--stacked mt-10">
              <div className="ledger-cell">
                <p className="ledger-value">
                  {ARTIST.stats.yearsExperience}
                </p>
                <p className="ledger-label">Years tattooing</p>
              </div>
              <div className="ledger-cell">
                <p className="ledger-value">
                  {ARTIST.stats.healedPieces}
                </p>
                <p className="ledger-label">Healed pieces</p>
              </div>
              <div className="ledger-cell">
                <p className="ledger-value">B&amp;G</p>
                <p className="ledger-label">Only specialty</p>
              </div>
              <div className="ledger-cell">
                <p className="ledger-value">EN · ES</p>
                <p className="ledger-label">Bilingual studio</p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-block rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#1a1816",
                }}
              >
                Book a consultation
              </Link>
              <a
                href={ARTIST.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.2em] underline-offset-4 transition hover:underline"
                style={{ color: "var(--muted)" }}
              >
                See recent work on Instagram ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="still-frame">
              <Image
                src="/about/julian-portrait.webp"
                alt="Julian Morales"
                width={1600}
                height={2000}
                sizes="(min-width: 1024px) 40vw, 90vw"
                priority
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio standards on vellum */}
      <div className="paper-block">
        <section className="px-5 pt-20 sm:px-8 sm:pt-24">
          <div className="mx-auto max-w-5xl">
            <p className="eyebrow">The work</p>
            <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl">
              What I tattoo
            </h2>
            <div className="mt-8 rule-index">
              {[
                {
                  t: "Portraits",
                  d: "Photoreal portraits of loved ones — babies, parents, grandparents — built shade by shade so the likeness holds for decades.",
                },
                {
                  t: "Religious imagery",
                  d: "Virgen, Jesús, angels, rosaries, cherubs. Devotional compositions designed as one piece, not a collage.",
                },
                {
                  t: "Memorial pieces",
                  d: "Tributes drawn with the care they ask for — references welcome, we shape the piece together in the consult.",
                },
                {
                  t: "Realism — lions, animals, nature",
                  d: "Fierce or quiet — whatever the piece calls for — rendered in true black & gray.",
                },
              ].map((s, i) => (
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

        <StudioStandards />
      </div>
    </main>
  );
}
