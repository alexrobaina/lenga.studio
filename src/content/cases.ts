// Portfolio clients ("Trabajamos con ellos" section). Each case's copy lives in t.cases.items[id].
// Screenshots of the client's site: public/casos/<id>/web-escritorio and web-celular (.avif + .webp), full page.
// To add a client: capture their site with `npm run snap -- <url> --size desktop,mobile --full --reduced-motion`,
// resize the captures to 1120 px (desktop) and 600 px (mobile, cropped) and add it here.
export type CaseId = "samay";

export type Case = {
  id: CaseId;
  name: string;
  url: string;
  domain: string;
  year: string;
  // Reversed logo (sits on the case background) and its width/height ratio.
  logo: string;
  logoRatio: number;
  // Width/height ratio of each full-page screenshot.
  shots: { desktop: number; mobile: number };
  // How much of the desktop page gets scrolled through (0 to 1): what comes after is footer and FAQ.
  travel: number;
  // The case is painted in the client's colors, not Lenga's.
  theme: { bg: string; fg: string; soft: string; line: string; accent: string };
  palette: { name: string; hex: string }[];
};

export const CASES: Case[] = [
  {
    id: "samay",
    name: "Samay Expeditions",
    url: "https://samay-expeditions.com/",
    domain: "samay-expeditions.com",
    year: "2026",
    logo: "/casos/samay/samay-horizontal-negativo.svg",
    logoRatio: 1009 / 154,
    shots: { desktop: 1120 / 8136, mobile: 600 / 6923 },
    travel: 0.62,
    theme: { bg: "#13233a", fg: "#f5f7fa", soft: "#b9c7d8", line: "#2b3e58", accent: "#79b8e8" },
    palette: [
      { name: "Nieve", hex: "#f5f7fa" },
      { name: "Hielo", hex: "#ddebf7" },
      { name: "Lavanda", hex: "#e6e3f5" },
      { name: "Celeste", hex: "#79b8e8" },
      { name: "Azul", hex: "#2563ae" },
    ],
  },
];
