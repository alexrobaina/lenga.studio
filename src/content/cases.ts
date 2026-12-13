// Portfolio clients ("Trabajamos con ellos" section). Each case's copy lives in t.cases.items[id].
// Screenshots of the client's site: public/casos/<id>/web-escritorio and web-celular (.avif + .webp), full page.
// To add a client: capture their site with `npm run snap -- <url> --size desktop,mobile --full --reduced-motion`,
// resize the captures to 1120 px (desktop) and 600 px (mobile, cropped) and add it here.
export type CaseId = "el-muro" | "samay";

export type Case = {
  id: CaseId;
  name: string;
  url: string;
  domain: string;
  year: string;
  // Reversed logo (sits on the case background) and its width/height ratio.
  // With `wordmark`, the logo is only the symbol and the name is set as text next to it
  // (for clients whose wordmark only exists as a font, not as a vector).
  logo: string;
  logoRatio: number;
  wordmark?: boolean;
  // Width/height ratio of each full-page screenshot.
  shots: { desktop: number; mobile: number };
  // How much of the desktop page gets scrolled through (0 to 1): what comes after is footer and FAQ.
  travel: number;
  // The case is painted in the client's colors, not Lenga's.
  theme: { bg: string; fg: string; soft: string; line: string; accent: string };
  palette: { name: string; hex: string }[];
};

// Most relevant to local businesses first: a restaurant, then a trekking company.
export const CASES: Case[] = [
  {
    id: "el-muro",
    name: "El Muro",
    url: "https://elmurochalten.vercel.app/",
    domain: "elmurochalten.vercel.app",
    year: "2026",
    logo: "/casos/el-muro/el-muro-arco.svg",
    logoRatio: 100 / 120,
    wordmark: true,
    shots: { desktop: 1120 / 7607, mobile: 600 / 7600 },
    travel: 0.8,
    // Walnut beams, tablecloth paper and the peach of the sunset: El Muro's own tokens.
    theme: { bg: "#2e1e15", fg: "#f7f0e6", soft: "#cdbbaa", line: "#4a3528", accent: "#f3d8c1" },
    palette: [
      { name: "Papel", hex: "#f7f0e6" },
      { name: "Durazno", hex: "#f3d8c1" },
      { name: "Rosa", hex: "#ecd3cf" },
      { name: "Lila", hex: "#dcd5e4" },
      { name: "Miel", hex: "#8e5226" },
    ],
  },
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
