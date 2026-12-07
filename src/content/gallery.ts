// Fotos de la sección Trabajos de cada página (compartido entre las galerías, el sitemap y los datos estructurados).
import type { Page } from "./routes";

// Inicio (negocios): el pueblo y su montaña, lo que también le sirve a un alojamiento.
// El refugio va primero: es la foto con color y gente; las de blanco y negro la acompañan.
export const CHALTEN = ["refugio-mates-cartas", "torre-bn-nubes", "nevada-refugio-bn"];
// Expediciones (agencias): lo que vive el grupo en el glaciar.
export const GLACIER = ["carpa-glaciar-2", "cruce-cuerda-rio", "esquiadora-valle-laguna", "tormenta-bn-brazos"];
// Gastronomía (Buenos Aires): la serie que más le habla a restaurantes y cafés.
export const FOOD_COLS = [
  ["caraotas-queso-hoja"],
  ["tajadas-queso-hoja", "tequenos-plato"],
  ["arepa-carne", "ensalada-cuencos"],
];
// Vuelta al Huemul (noviembre 2026), el trabajo más reciente. Cada columna mezcla una luz distinta:
// cielo azul, niebla gris y la luz dorada del lago, para que ninguna columna quede de un solo tono.
export const HUEMUL_COLS = [
  ["huemul-fila-glaciar", "huemul-tempanos-contraluz"],
  ["huemul-grietas-niebla", "huemul-caminante-laguna"],
  ["huemul-glaciar-lago", "huemul-tempanos-tarde"],
];
// Salidas grupales en Mendoza. Selección corta: menos fotos, más fuertes.
export const MENDOZA_COLS = [
  ["grupo-cresta-amanecer", "travesia-bn-nieve"],
  ["retrato-bn-cuerda", "luna-cerro-nevado"],
  ["tres-ladera-nevada", "valle-atardecer-rosa"],
];

// Cada serie en columnas usa el texto de t.work[id].
export type SeriesId = "food" | "huemul" | "mendoza";
export type Series = { id: SeriesId; anchor: string; cols: string[][] };

// Galería horizontal y series en columnas de cada página (la más reciente primero).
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
