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
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-12 items-center rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
                style={{ backgroundColor: "var(--accent)", color: "#1a1816" }}
              >
                Book a session
              </Link>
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

    </main>
  );
}

