// Photos for each page's Works section (shared by the galleries, the sitemap and the structured data).
import type { Page } from "./routes";

// Home (businesses): the town and its mountain, which also works for a lodge.
// The mountain-hut photo goes first: it's the one with color and people; the black-and-white ones accompany it.
export const CHALTEN = ["refugio-mates-cartas", "torre-bn-nubes", "nevada-refugio-bn"];
// Expeditions (agencies): what the group lives through on the glacier.
export const GLACIER = ["carpa-glaciar-2", "cruce-cuerda-rio", "esquiadora-valle-laguna", "tormenta-bn-brazos"];
// Food: the series that speaks most to restaurants and cafés. One chapter per place, most recent first.
// To add a client: add its photos to scripts/optimize-images.mjs, a chapter here and its copy in
// t.work.food.places[id] and t.photos. The first photo opens the chapter (full width if it's landscape).
export type FoodPlaceId = "el-muro" | "bar-buenos-aires";
export type FoodPlace = { id: FoodPlaceId; photos: string[] };
export const FOOD: FoodPlace[] = [
  { id: "el-muro", photos: ["el-muro-cordero-cruz", "el-muro-bife", "el-muro-lasagna", "el-muro-locro"] },
  {
    id: "bar-buenos-aires",
    photos: ["tequenos-plato", "caraotas-queso-hoja", "tajadas-queso-hoja", "arepa-carne", "ensalada-cuencos"],
  },
];
export const FOOD_ANCHOR = "gastronomia";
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
export type SeriesId = "huemul" | "mendoza";
export type Series = { id: SeriesId; anchor: string; cols: string[][] };

// Horizontal gallery, food chapters and column series for each page (most recent first).
export const GALLERY: Record<Page, { strip: string[]; food?: FoodPlace[]; series: Series[] }> = {
  home: { strip: CHALTEN, food: FOOD, series: [] },
  expeditions: {
    strip: GLACIER,
    series: [
      { id: "huemul", anchor: "huemul", cols: HUEMUL_COLS },
      { id: "mendoza", anchor: "mendoza", cols: MENDOZA_COLS },
    ],
  },
};

export const galleryPhotos = (page: Page) => [
  ...GALLERY[page].strip,
  ...(GALLERY[page].food ?? []).flatMap((p) => p.photos),
  ...GALLERY[page].series.flatMap((s) => s.cols.flat()),
];
