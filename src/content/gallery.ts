// Photos for each page's Works section (shared by the galleries, the sitemap and the structured data).
import type { Page } from "./routes";

// Home (businesses): the town and its mountain, which also works for a lodge.
// The mountain-hut photo goes first: it's the one with color and people; the black-and-white ones accompany it.
export const CHALTEN = ["refugio-mates-cartas", "torre-bn-nubes", "nevada-refugio-bn"];
// Expeditions (agencies): what the group lives through on the glacier.
export const GLACIER = ["carpa-glaciar-2", "cruce-cuerda-rio", "esquiadora-valle-laguna", "tormenta-bn-brazos"];
// Food (Buenos Aires): the series that speaks most to restaurants and cafés.
export const FOOD_COLS = [
  ["caraotas-queso-hoja"],
  ["tajadas-queso-hoja", "tequenos-plato"],
  ["arepa-carne", "ensalada-cuencos"],
];
// Huemul Circuit (November 2026), the most recent work. Each column mixes a different light:
// blue sky, grey fog and the golden light on the lake, so no column ends up in a single tone.
export const HUEMUL_COLS = [
  ["huemul-fila-glaciar", "huemul-tempanos-contraluz"],
  ["huemul-grietas-niebla", "huemul-caminante-laguna"],
  ["huemul-glaciar-lago", "huemul-tempanos-tarde"],
];
// Group trips in Mendoza. Short selection: fewer, stronger photos.
export const MENDOZA_COLS = [
  ["grupo-cresta-amanecer", "travesia-bn-nieve"],
  ["retrato-bn-cuerda", "luna-cerro-nevado"],
  ["tres-ladera-nevada", "valle-atardecer-rosa"],
];

// Each column series uses the copy in t.work[id].
export type SeriesId = "food" | "huemul" | "mendoza";
export type Series = { id: SeriesId; anchor: string; cols: string[][] };

// Horizontal gallery and column series for each page (most recent first).
export const GALLERY: Record<Page, { strip: string[]; series: Series[] }> = {
  home: { strip: CHALTEN, series: [{ id: "food", anchor: "gastronomia", cols: FOOD_COLS }] },
  expeditions: {
    strip: GLACIER,
    series: [
      { id: "huemul", anchor: "huemul", cols: HUEMUL_COLS },
      { id: "mendoza", anchor: "mendoza", cols: MENDOZA_COLS },
    ],
  },
};

export const galleryPhotos = (page: Page) => [...GALLERY[page].strip, ...GALLERY[page].series.flatMap((s) => s.cols.flat())];
