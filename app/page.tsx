import HomeHero from "@/components/home/Hero";
import ProofStrip from "@/components/home/ProofStrip";
import {
  PortfolioSection,
  FaqSection,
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

        <div className="paper-block">
          <FaqSection />
        </div>

        <CtaBanner />
      </div>
    </div>
  );
}
