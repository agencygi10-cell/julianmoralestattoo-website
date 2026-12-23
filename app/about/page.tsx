import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  openGraph: {"url":"/about","title":"About Julian Morales | Tattoo Artist in San Jose","description":"Meet Julian Morales, a black and gray realism tattoo artist in San Jose, CA. Explore custom portraits, religious tattoos and memorial work.","images":["/about/julian-portrait.webp"]},
  alternates: { canonical: "/about" },
  title: "About Julian Morales | Tattoo Artist in San Jose",
  description: "Meet Julian Morales, a black and gray realism tattoo artist in San Jose, CA. Explore custom portraits, religious tattoos and memorial work.",
};

export default function AboutPage() {
  return (
    <main className="relative">
      <section className="about-hero">
        <div className="about-hero__video-wrap" aria-hidden="true">
          <video
            className="about-hero__video"
            src="https://assets.vidiq.com/compositions/740c023d-0226-4acb-b352-b1664b91d159/q1ntxsoo2e7e9eocscprhokg.mp4"
            poster="/about/julian-portrait.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
        <div className="about-hero__shade" aria-hidden="true" />
        <div className="about-hero__content mx-auto max-w-6xl px-5 sm:px-8">
          <p className="eyebrow">The artist behind the work</p>
          <h1 className="mt-5 font-display text-5xl font-light leading-[1.02] sm:text-6xl lg:text-7xl">Julian Morales</h1>
          <p className="mt-6 max-w-xl font-display text-xl italic leading-snug sm:text-2xl">Black &amp; gray realism, made personal.</p>
        </div>
      </section>

      <section className="paper-block px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <p className="eyebrow">The story</p>
            <h2 className="mt-5 font-display text-4xl font-light leading-tight sm:text-5xl">Made for you.<br />Made to last.</h2>
          </div>
          <div className="md:pt-9">
            <p className="max-w-xl text-base leading-relaxed sm:text-lg">
              I&apos;m Julian, a San José tattoo artist specializing in black &amp; gray realism. I create custom portraits, religious imagery and memorial pieces shaped around each client&apos;s story.
            </p>
            <p className="mt-5 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              Private studio · By appointment · English &amp; Spanish
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
              style={{ backgroundColor: "var(--accent)", color: "#1a1816" }}
            >
              Book a session
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
