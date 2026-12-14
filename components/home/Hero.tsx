import Image from "next/image";
import Link from "next/link";
import { ARTIST } from "@/lib/site";

/**
 * Home hero — cinematic still anchored right, copy over the charcoal left.
 * Mirrors ezequielhernandezart.com's pattern; the photo blends into the bar
 * so the two meet without a visible seam (see .hero-cinematic in globals.css).
 *
 * A2P: the H1 is the artist's real name (the registered brand). Reviewers
 * must identify the sender instantly — never swap for the marketing headline.
 */
export default function HomeHero() {
  return (
    <section
      className="hero-cinematic relative z-10"
      aria-labelledby="hero-heading"
    >
      <div className="hero-cinematic__media">
        <Image
          src="/about/julian-home.png"
          alt={`${ARTIST.name}, tattoo artist in ${ARTIST.location}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "75% center" }}
        />
      </div>
      <div className="hero-cinematic__scrim" aria-hidden />

      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-xl">
          <p className="rise rise-1 eyebrow">
            {ARTIST.location} · By appointment
          </p>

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

          <p
            className="rise rise-3 mt-4 text-base leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            Custom portraits, religious imagery, and memorial pieces — built
            shade by shade in the Bay Area.
          </p>

          <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-block rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
              style={{ backgroundColor: "var(--accent)", color: "#1a1816" }}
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
