"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (mobileMenu.current) mobileMenu.current.open = false;
  }, [pathname]);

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

        <div className="flex items-center gap-2 sm:gap-5">
          {items.map((it) => (
            <Link
              key={it.key}
              href={it.href}
              className="hidden text-xs uppercase tracking-[0.2em] opacity-70 transition hover:opacity-100 sm:inline-block"
            >
              {it.label}
            </Link>
          ))}
          <details ref={mobileMenu} className="mobile-menu sm:hidden">
            <summary aria-label="Open navigation menu" className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/20">
              <span className="h-px w-5 bg-white" />
              <span className="h-px w-5 bg-white" />
              <span className="h-px w-5 bg-white" />
            </summary>
            <div className="mobile-menu__panel">
              {items.map((it) => (
                <Link key={it.key} href={it.href} className="block border-b border-white/10 px-2 py-3 text-sm uppercase tracking-[0.16em] last:border-0">
                  {it.label}
                </Link>
              ))}
            </div>
          </details>
          <Link
            href="/contact"
            className="mobile-book flex min-h-11 items-center rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition hover:brightness-125"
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
