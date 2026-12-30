import Image from "next/image";
import Link from "next/link";
import { ARTIST } from "@/lib/site";

export default function HomeHero() {
  return (
    <section
      className="hero-cinematic home-hero relative z-10"
      aria-labelledby="hero-heading"
    >
      <div className="hero-cinematic__media">
        <Image
          src="/about/julian-home-2026.webp"
          alt={`${ARTIST.name}, tattoo artist in ${ARTIST.location}`}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="hero-cinematic__scrim" aria-hidden />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-xl">
          <p className="rise rise-1 eyebrow">{ARTIST.location} · By appointment</p>
          <h1
            id="hero-heading"
            className="rise rise-2 mt-5 font-display text-5xl font-light leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            {ARTIST.name}
          </h1>

          <p
            className="rise rise-3 mt-5 font-display text-xl italic leading-snug sm:text-2xl"
            style={{ color: "var(--accent)" }}
          >
            Black &amp; gray realism, drawn for the long view.
          </p>
          <p className="rise rise-3 mt-4 max-w-lg text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Custom portraits, religious imagery, and memorial pieces — built shade by shade in the Bay Area.
          </p>
          <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ backgroundColor: "var(--accent)", color: "var(--bg)", outlineColor: "var(--accent)" }}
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
      </div>
    </section>
  );
}
