import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Julian Morales — Black & Gray Realism Tattoo Artist · San José, CA",
  description:
    "Custom black & gray realism tattoos by Julian Morales — portraits, religious imagery, and memorial pieces. Based in San José, California. Bilingual EN/ES. By appointment only.",
  keywords: [
    "tattoo artist San Jose",
    "black and gray realism",
    "portrait tattoo",
    "religious tattoo",
    "memorial tattoo",
    "Bay Area tattoo artist",
    "Julian Morales tattoo",
  ],
  openGraph: {
    title: "Julian Morales — Black & Gray Realism Tattoo Artist",
    description:
      "Custom black & gray realism tattoos in San José, California. Portraits, religious imagery, memorial pieces.",
    type: "website",
    locale: "en_US",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${instrument.variable} font-body grain`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
