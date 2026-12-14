import type { Config } from "tailwindcss";

/**
 * Palette (2026-12-09 — "Ezequiel editorial" restyle):
 *   charcoal #1a1816 (dark ground — warmer than Ezequiel's slate, reads as ink)
 *   vellum   #f5efe3 (paper block — aged cream, not clean white)
 *   brass    #b8863a (accent — burnished bronze, "church gold")
 *
 * `brand.*` keys mirror the previous black/gold palette so legacy components
 * (Contact.tsx form controls, card-dark, btn-gold, etc.) keep working without
 * a rewrite — the hex values change, the class names do not.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#1a1816",      // charcoal ground
          ink: "#262320",        // one shade up — form bg, cards
          deep: "#1f1d1a",       // between black and ink
          charcoal: "#2d2a26",
          white: "#ffffff",
          cream: "#f5efe3",      // vellum
          gold: "#b8863a",       // brass accent
          "gold-light": "#d4a862",
          "gold-dark": "#8a6329",
          crimson: "#b84242",    // for form errors (kept muted vs original)
        },
      },
      fontFamily: {
        // Fraunces for display (editorial serif, like Ezequiel). Instrument
        // Sans for body. Cinzel is kept as a fallback for legacy references.
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider: "0.08em",
        widest: "0.2em",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #d4a862 0%, #b8863a 50%, #8a6329 100%)",
      },
      boxShadow: {
        gold: "0 0 30px -8px rgba(184, 134, 58, 0.4)",
        "gold-lg": "0 0 60px -12px rgba(184, 134, 58, 0.5)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
