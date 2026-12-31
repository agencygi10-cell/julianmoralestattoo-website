import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioCarousel from "@/components/PortfolioCarousel";

export const metadata: Metadata = {
  openGraph: {"url":"/portfolio","title":"Black & Gray Tattoo Portfolio | Julian Morales, San Jose","description":"Explore black and gray realism tattoos by Julian Morales in San Jose: portraits, religious imagery, memorial tattoos and custom compositions.","images":["/about/julian-portrait-smile-dark-2026.webp"]},
  alternates: { canonical: "/portfolio" },
  title: "Black & Gray Tattoo Portfolio | Julian Morales, San Jose",
  description: "Explore black and gray realism tattoos by Julian Morales in San Jose: portraits, religious imagery, memorial tattoos and custom compositions.",
};

/**
 * Portfolio — the full grid. Same `.work-grid` hierarchy pattern as the home
 * teaser, extended to the full portfolio.
 */
const PORTFOLIO = [
  "/portfolio/tattoo-01.webp",
  "/portfolio/tattoo-10.jpg",
  "/portfolio/tattoo-18.jpg",
  "/portfolio/tattoo-15.jpg",
  "/portfolio/tattoo-02.webp",
  "/portfolio/tattoo-11.jpg",
  "/portfolio/tattoo-03.webp",
  "/portfolio/tattoo-12.jpg",
  "/portfolio/tattoo-16.jpg",
  "/portfolio/tattoo-04.jpg",
  "/portfolio/tattoo-17.jpg",
  "/portfolio/tattoo-05.jpg",
  "/portfolio/tattoo-06.jpeg",
  "/portfolio/tattoo-08.jpeg",
  "/portfolio/tattoo-19.jpg",
  "/portfolio/tattoo-20.jpg",
  "/portfolio/tattoo-21.jpg",
  "/portfolio/tattoo-22.jpg",
  "/portfolio/tattoo-23.jpg",
  "/portfolio/tattoo-25.jpg",
  "/portfolio/tattoo-26.jpg",
  "/portfolio/tattoo-27.jpg",
  "/portfolio/tattoo-28.jpg",
];

export default function PortfolioPage() {
  return (
    <main className="relative">
      <section className="hero-cinematic portfolio-hero relative" aria-labelledby="portfolio-heading">
        <div className="hero-cinematic__media">
          <Image
            src="/about/julian-home.png"
            alt="Julian Morales tattooing a client"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="hero-cinematic__scrim" aria-hidden="true" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-11 pt-28 sm:px-8 sm:pb-14 lg:pb-16">
          <p className="eyebrow">Selected work</p>
          <h1 id="portfolio-heading" className="mt-5 font-display text-[clamp(3.5rem,13vw,5.5rem)] font-light leading-[0.96] text-white sm:text-7xl lg:text-[6.5rem]">
            Portfolio
          </h1>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <video
            src="/videos/julian-portfolio-design.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="metadata"
            poster="/videos/julian-portfolio-design.jpg"
            aria-label="Julian Morales sketching a tattoo design"
            width={1280}
            height={720}
            className="mb-10 block aspect-video w-full border object-cover sm:mb-14"
            style={{ borderColor: "var(--hairline)", backgroundColor: "var(--bg)" }}
          />
          <PortfolioCarousel images={PORTFOLIO} />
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
