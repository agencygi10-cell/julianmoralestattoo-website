import HomeHero from "@/components/home/Hero";
import ProofStrip from "@/components/home/ProofStrip";
import type { Metadata } from "next";
export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", title: "Julian Morales — Black & Gray Tattoo Artist in San Jose", description: "Custom black and gray realism, portrait and memorial tattoos in San Jose, California. Book a consultation with Julian Morales.", images: ["/about/julian-portrait-smile-dark-2026.webp"] } };
import StudioLocation from "@/components/StudioLocation";
import {
  PortfolioSection,
  CtaBanner,
} from "@/components/sections";

/**
 * Home — editorial dress in Julian's own palette (charcoal / vellum / brass).
 * Alternates dark → paper → dark. The 4-step Process block was removed on
 * 2026-12-10: Marco flagged it as an AI-template tell ("todas las web de IA
 * tienen eso"). FAQ carries the A2P established-business signal.
 */
export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <HomeHero />
      <ProofStrip />

      <div className="relative z-10">
        <PortfolioSection />

        <StudioLocation />
        <CtaBanner />
      </div>
    </div>
  );
}
