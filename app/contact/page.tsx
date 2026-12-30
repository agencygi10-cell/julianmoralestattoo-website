import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  openGraph: {"url":"/contact","title":"Book a Tattoo Consultation in San Jose | Julian Morales","description":"Book with Julian Morales at 1621 Alum Rock Ave, San Jose, CA 95116. Send your tattoo idea and optional reference photos. English and Spanish welcome.","images":["/about/julian-portrait-smile-dark-2026.webp"]},
  alternates: { canonical: "/contact" },
  title: "Book a Tattoo Consultation in San Jose | Julian Morales",
  description: "Book with Julian Morales at 1621 Alum Rock Ave, San Jose, CA 95116. Send your tattoo idea and optional reference photos. English and Spanish welcome.",
};

export default function ContactPage() {
  return (
    <main className="relative">
      <Contact />
    </main>
  );
}
