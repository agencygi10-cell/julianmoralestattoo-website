import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ARTIST, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "8ml5Ael5T2uzfGeeC_uI4YicpU79A74V1G59LtE4-xg" },
  robots: { index: true, follow: true },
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
    siteName: "Julian Morales Tattoo",
    images: [{ url: "/about/julian-portrait-smile-dark-2026.webp", alt: "Julian Morales, tattoo artist in San Jose" }],
  },
  twitter: { card: "summary_large_image", images: ["/about/julian-portrait-smile-dark-2026.webp"] },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" />
      </head>
      <body className="font-body grain">
        <Navbar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TattooParlor",
          "@id": `${SITE_URL}/#studio`,
          name: "Julian Morales",
          url: SITE_URL,
          description: "Custom black and gray realism tattoos in San Jose, California. Portraits, religious imagery and memorial pieces. By appointment only.",
          image: `${SITE_URL}/about/julian-portrait-smile-dark-2026.webp`,
          telephone: ARTIST.phoneRaw,
          email: ARTIST.email,
          address: { "@type": "PostalAddress", streetAddress: ARTIST.studio.street, addressLocality: ARTIST.studio.city, addressRegion: ARTIST.studio.state, postalCode: ARTIST.studio.zip, addressCountry: "US" },
          sameAs: [ARTIST.social.instagram],
          hasMap: "https://www.google.com/maps/search/?api=1&query=1621+Alum+Rock+Ave+San+Jose+CA+95116",
          areaServed: "San Jose and the San Francisco Bay Area",
        }).replace(/</g, "\\u003c") }} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
