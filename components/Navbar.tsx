import Link from "next/link";
import { ARTIST } from "@/lib/site";

/**
 * Minimal editorial nav — wordmark + three items + outlined CTA. Mirrors the
 * "classic" dress of ezequielhernandezart.com but in Julian's own tokens.
 * Transparent over the hero, with a hairline bottom border.
 */
const items: { key: string; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "portfolio", label: "Portfolio", href: "/portfolio" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header
      className="relative z-20 border-b"
      style={{ borderColor: "var(--hairline)" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        {/* A2P: the wordmark stays as real text. */}
        <Link href="/" className="min-w-0">
          <span className="font-display text-base font-medium tracking-tight">
            {ARTIST.name}
          </span>
        </Link>

        <div className="flex items-center gap-5">
          {items.map((it) => (
            <Link
              key={it.key}
              href={it.href}
              className="hidden text-xs uppercase tracking-[0.2em] opacity-70 transition hover:opacity-100 sm:inline-block"
            >
              {it.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition hover:brightness-125"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
            }}
          >
            Book
          </Link>
        </div>
      </nav>
    </header>
  );
}
