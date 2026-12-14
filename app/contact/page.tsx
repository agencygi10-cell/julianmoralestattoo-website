import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { FaqSection, NextSteps } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact — Julian Morales",
  description:
    "Book a consultation with Julian Morales. Send your tattoo idea, references, and details — response within 48 hours, in English or Spanish.",
};

/**
 * Contact — the form component is kept BYTE-FOR-BYTE intact (A2P consent
 * copy, phone, address, SMS disclosures) — only the page around it changes.
 */
export default function ContactPage() {
  return (
    <main className="relative">
      <Contact />

      {/* What happens next — editorial ruled strip */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-light sm:text-3xl">
            What happens next
          </h2>
          <NextSteps />
        </div>
      </section>

      <div className="paper-block">
        <FaqSection />
      </div>
    </main>
  );
}
