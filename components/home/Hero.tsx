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
        <video
          src="/videos/julian-home-design.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="home-hero__video"
        />
      </div>
      <div className="hero-cinematic__scrim" aria-hidden />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-24">
        <div className="max-w-xl">
          <p className="rise rise-1 eyebrow">{ARTIST.location} · By appointment</p>
          <h1
            id="hero-heading"
            className="rise rise-2 mt-4 font-display text-5xl font-light leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            {ARTIST.name}
          </h1>
          <p
            className="rise rise-3 mt-4 font-display text-xl italic leading-snug sm:text-2xl"
            style={{ color: "var(--accent)" }}
          >
            Black &amp; gray realism.
          </p>
          <div className="rise rise-4 mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ backgroundColor: "var(--accent)", color: "var(--bg)", outlineColor: "var(--accent)" }}
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

