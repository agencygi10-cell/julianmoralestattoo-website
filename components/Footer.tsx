import Link from "next/link";
import { ARTIST } from "@/lib/site";

/**
 * Shared footer — businessName + city/state, email/phone, IG, and Privacy +
 * Terms links on EVERY page (A2P reviewers check this), plus the standing
 * SMS disclosure line.
 */
export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-3 sm:px-8">
        <div className="min-w-0">
          <p className="font-display text-base font-semibold">
            {ARTIST.name}
          </p>
          <p className="mt-2 text-xs" style={{ color: "var(--muted)" }}>
            {ARTIST.tagline}
          </p>
          <div
            className="mt-3 space-y-1 text-xs"
            style={{ color: "var(--muted)" }}
          >
            <p>{ARTIST.location}</p>
            <p>
              <a
                className="transition hover:underline"
                href={`mailto:${ARTIST.email}`}
              >
                {ARTIST.email}
              </a>
            </p>
            <p>
              <a
                className="transition hover:underline"
                href={`tel:${ARTIST.phoneRaw}`}
              >
                {ARTIST.phone}
              </a>
            </p>
          </div>
        </div>

        <nav className="text-sm">
          <p
            className="text-[10px] uppercase tracking-[0.24em]"
            style={{ color: "var(--muted)" }}
          >
            Pages
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/" className="transition hover:opacity-70">
                Home
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="transition hover:opacity-70">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:opacity-70">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:opacity-70">
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="font-medium"
                style={{ color: "var(--accent)" }}
              >
                Book a session →
              </Link>
            </li>
          </ul>
        </nav>

        <div className="text-sm">
          <p
            className="text-[10px] uppercase tracking-[0.24em]"
            style={{ color: "var(--muted)" }}
          >
            Legal &amp; social
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/privacy" className="transition hover:opacity-70">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:opacity-70">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <a
                href={ARTIST.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:opacity-70"
              >
                Instagram ↗
              </a>
            </li>
          </ul>
          <p
            className="mt-4 max-w-xs text-[11px] leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            SMS: message frequency varies, message &amp; data rates may apply.
            Reply STOP to unsubscribe, HELP for help.
          </p>
        </div>
      </div>
      <div
        className="border-t py-5 text-center text-[11px]"
        style={{ borderColor: "var(--hairline)", color: "var(--muted)" }}
      >
        © {new Date().getFullYear()} {ARTIST.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
