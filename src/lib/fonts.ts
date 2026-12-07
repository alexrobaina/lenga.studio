import { Schibsted_Grotesk } from "next/font/google";
import localFont from "next/font/local";

// Fraunces: headings. Optical size (opsz) per level in globals.css and SOFT 50 (the "tamed" Fraunces).
// Self-hosted and trimmed (scripts/instance-fonts.py): SOFT fixed at 50, weight 400–600 and opsz 18–72.
// The same design as Google's, at 50 KB regular and 62 KB italic instead of 117 and 145:
// on mobile these were the files that held up the hero illustration (LCP).
// The italic is preloaded: the second line of the hero heading (home and expeditions) is above
// the fold, and without preloading the font swap would be visible.
export const serif = localFont({
  src: [
    { path: "./fonts/fraunces-latin.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/fraunces-latin-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Schibsted Grotesk: body text and UI (26/11/2026, replaces Figtree).
// Firmer and more editorial: contrasts with Fraunces and sets Lenga apart from Cordada, which uses Figtree.
export const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
