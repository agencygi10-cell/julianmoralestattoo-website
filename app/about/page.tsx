import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ARTIST } from "@/lib/site";

export const metadata: Metadata = {
  openGraph: {
    url: "/about",
    title: "About Julian Morales | Tattoo Artist in San Jose",
    description:
      "Meet Julian Morales, a black and gray realism tattoo artist in San Jose, CA. Explore custom portraits, religious tattoos and memorial work.",
    images: ["/about/julian-portrait-smile-dark-2026.webp"],
  },
  alternates: { canonical: "/about" },
  title: "About Julian Morales | Tattoo Artist in San Jose",
  description:
    "Meet Julian Morales, a black and gray realism tattoo artist in San Jose, CA. Explore custom portraits, religious tattoos and memorial work.",
};

const specialties = [
  {
    title: "Portraits",
    description: "Custom portraits that hold the expression and story behind the reference.",
  },
  {
    title: "Religious imagery",
    description: "Black and gray devotional pieces composed around your idea and placement.",
  },
  {
    title: "Memorial pieces",
    description: "Personal tributes shaped together from the images and memories you bring.",
  },
] as const;

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden">
      <section className="px-5 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-28" aria-labelledby="about-heading">
        <div className="mx-auto max-w-5xl">
          <p className="rise rise-1 eyebrow">About</p>
          <h1 id="about-heading" className="rise rise-2 mt-5 max-w-2xl font-display text-4xl font-light leading-tight sm:text-6xl">
            {ARTIST.name}
          </h1>

          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="rise rise-3 lg:col-span-7">
              <p className="font-display text-lg font-light leading-relaxed sm:text-xl">
                I&apos;m Julian, a San José tattoo artist specializing in black &amp; gray realism. I create custom portraits, religious imagery and memorial pieces shaped around each client&apos;s story.
              </p>
              <p className="mt-5 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                My studio is private and by appointment. We plan the size, placement and direction together so the piece feels personal and fits naturally on the body. English and Spanish are both welcome.
              </p>

              <div className="ledger ledger--stacked mt-10">
                <div className="ledger-cell">
                  <p className="ledger-value">{ARTIST.stats.yearsExperience}</p>
                  <p className="ledger-label">Years tattooing</p>
                </div>
                <div className="ledger-cell">
                  <p className="ledger-value">{ARTIST.stats.healedPieces}</p>
                  <p className="ledger-label">Healed pieces</p>
                </div>
                <div className="ledger-cell">
                  <p className="ledger-value">B&amp;G</p>
                  <p className="ledger-label">Specialty</p>
                </div>
                <div className="ledger-cell">
                  <p className="ledger-value">EN · ES</p>
                  <p className="ledger-label">Languages</p>
                </div>
              </div>
            </div>

            <div className="rise rise-3 still-frame lg:col-span-5">
              <Image
                src="/about/julian-portrait-smile-dark-2026.webp"
                alt="Julian Morales, black and gray realism tattoo artist"
                width={1080}
                height={1350}
                sizes="(min-width: 1024px) 40vw, 100vw"
                priority
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="paper-block">
        <section className="px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="work-heading">
          <div className="mx-auto max-w-5xl">
            <h2 id="work-heading" className="font-display text-3xl font-light sm:text-4xl">The work</h2>
            <div className="mt-8 rule-index">
              {specialties.map((specialty, index) => (
                <div key={specialty.title} className="rule-row">
                  <span className="rule-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-sm font-semibold">{specialty.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{specialty.description}</p>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-10 inline-flex min-h-12 items-center rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
              style={{ backgroundColor: "var(--accent)", color: "#1a1816" }}
            >
              Book a session
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
