// Clientes del portfolio (sección "Trabajamos con ellos"). El texto de cada caso va en t.cases.items[id].
// Capturas del sitio del cliente: public/casos/<id>/web-escritorio y web-celular (.avif + .webp), página completa.
// Para sumar un cliente: capturar su sitio con `npm run snap -- <url> --size desktop,mobile --full --reduced-motion`,
// pasar las capturas a 1120 px (escritorio) y 600 px (celular, recortada) y agregarlo acá.
export type CaseId = "samay";

export type Case = {
  id: CaseId;
  name: string;
  url: string;
  domain: string;
  year: string;
  // Logo en negativo (va sobre el fondo del caso) y su proporción ancho/alto.
  logo: string;
  logoRatio: number;
  // Proporción ancho/alto de cada captura de página completa.
  shots: { desktop: number; mobile: number };
  // Cuánto de la página de escritorio se recorre (0 a 1): lo que viene después es pie y preguntas.
  travel: number;
  // El caso se pinta con los colores del cliente, no con los de Lenga.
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
