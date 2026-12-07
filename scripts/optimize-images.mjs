// Generates the site's photos in AVIF + WebP at several widths, plus a blurred placeholder.
// Usage: npm run images   (reads from ../04-fotos/todas, writes to public/img and src/content/images.generated.json)
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("../04-fotos/todas");
const OUT = path.resolve("public/img");
const JSON_OUT = path.resolve("src/content/images.generated.json");
const WIDTHS = [480, 800, 1200, 1600];
// Maximum published width: larger originals (for example, the ones downloaded from Behance at 2000 px) are scaled down to this.
const MAX = 1600;

// Only photos approved for use. Removed on request: pareja-laguna-de-los-tres, retrato-bn-guia.
// Pending permission from the CAM: cumbre-grupal-cam.
const PHOTOS = [
  "chalten/atardecer-cordon-torre",
  "chalten/carpa-glaciar-1",
  "chalten/carpa-glaciar-2",
  "chalten/refugio-mates-cartas",
  "chalten/nevada-refugio-bn",
  "chalten/torre-bn-nubes",
  "chalten/cruce-cuerda-rio",
  "chalten/esquiadora-valle-laguna",
  "chalten/carpa-hielo-atardecer",
  "chalten/preparando-equipo-morena",
  "chalten/tormenta-bn-brazos",
  "mendoza/mapa-brujula",
  "mendoza/retrato-bn-cuerda",
  "mendoza/retrato-bn-buff",
  "mendoza/subida-grupo-pastizal",
  "mendoza/grupo-cresta-amanecer",
  "mendoza/grupo-pared-roca",
  "mendoza/tres-ladera-nevada",
  "mendoza/travesia-bn-nieve",
  "mendoza/luna-cerro-nevado",
  "mendoza/valle-atardecer-rosa",
  "mendoza/mochila-mirando-valle",
  "mendoza/panoramica-cordillera",
  // Huemul Circuit (November 2026). They arrived at 1200 px: ask for the full-resolution originals.
  // Unpublished: huemul-glaciar-nublado (repeats grietas-niebla) and huemul-retrato-bosque (recognizable person, permission missing).
  "huemul/huemul-fila-glaciar",
  "huemul/huemul-grietas-niebla",
  "huemul/huemul-caminante-laguna",
  "huemul/huemul-glaciar-lago",
  "huemul/huemul-tempanos-contraluz",
  "huemul/huemul-tempanos-tarde",
  // Food: Alex's "Food" project on Behance. Buenos Aires; mostly for a bar, 2016.
  "gastronomia/caraotas-queso-hoja",
  "gastronomia/tajadas-queso-hoja",
  "gastronomia/tequenos-plato",
  "gastronomia/arepa-carne",
  "gastronomia/ensalada-cuencos",
  // El Muro, El Chaltén (season 2026–27). Originals: ~/Desktop/el muro/el muro fotos
  // (H24A5470, el_muro-070, el_muro-103, el_muro-221).
  "gastronomia/el-muro-cordero-cruz",
  "gastronomia/el-muro-bife",
  "gastronomia/el-muro-lasagna",
  "gastronomia/el-muro-locro",
];

// Team portraits (optional): 04-fotos/todas/equipo/alex.jpg and agostina.jpg (also .jpeg, .png, .webp).
// If present, "Nosotros" (About) shows the photos instead of the illustration.
const EXTS = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG"];
const findSource = (p) => EXTS.map((e) => path.join(SRC, `${p}${e}`)).find((f) => fs.existsSync(f));
for (const who of ["alex", "agostina"]) if (findSource(`equipo/${who}`)) PHOTOS.push(`equipo/${who}`);

// On the host (Vercel, etc.) only the web/ folder is uploaded: the originals in ../04-fotos aren't there.
// In that case the already generated images (public/img + images.generated.json) are used and nothing is done.
if (!fs.existsSync(SRC)) {
  console.log(`· ${SRC} not found: using the photos already generated in public/img.`);
  process.exit(0);
}

fs.mkdirSync(OUT, { recursive: true });
const previous = fs.existsSync(JSON_OUT) ? JSON.parse(fs.readFileSync(JSON_OUT, "utf8")) : {};
const manifest = {};

for (const p of PHOTOS) {
  const file = findSource(p);
  const id = path.basename(p);
  if (!file) {
    // The original is missing: keep what was already generated, if any.
    if (previous[id]) manifest[id] = previous[id];
    console.warn(`! Missing original for ${p}${previous[id] ? " (keeping the generated version)" : ""}`);
    continue;
  }
  const img = sharp(file).rotate();
  const meta = await img.metadata();
  // Published dimensions: at most MAX wide, keeping the aspect ratio.
  const scale = Math.min(1, MAX / meta.width);
  const width = Math.round(meta.width * scale);
  const height = Math.round(meta.height * scale);
  const widths = WIDTHS.filter((w) => w < width).concat(width).filter((v, i, a) => a.indexOf(v) === i);
  for (const w of widths) {
    const base = path.join(OUT, `${id}-${w}`);
    // Downscale + light sharpening (recovers sharpness lost when shrinking) and efficient encoding.
    const resized = () => sharp(file).rotate().resize(w).sharpen({ sigma: w < 1000 ? 0.6 : 0.4 });
    if (!fs.existsSync(`${base}.avif`)) await resized().avif({ quality: 50, effort: 8, chromaSubsampling: "4:2:0" }).toFile(`${base}.avif`);
    if (!fs.existsSync(`${base}.webp`)) await resized().webp({ quality: 72, smartSubsample: true, effort: 6 }).toFile(`${base}.webp`);
  }
  const blur = await sharp(file).rotate().resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  manifest[id] = {
    width,
    height,
    widths,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`✓ ${id} (${width}×${height}) → ${widths.join(", ")}`);
}

fs.mkdirSync(path.dirname(JSON_OUT), { recursive: true });
fs.writeFileSync(JSON_OUT, JSON.stringify(manifest, null, 2));

// Social sharing image (Open Graph), 1200 × 630.
const ogLogo = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="#121a16" stop-opacity="0"/><stop offset="1" stop-color="#121a16" stop-opacity="0.85"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g transform="translate(64 452) scale(0.75)"><path d="M8 84 H74 C86 84 93 79 98 71 L113 41 L121 16 L128 44 L137 27 L145 55 C149 64 155 73 165 79 C171 83 176 84 184 84 H232" fill="none" stroke="#F3EEE4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy="30" r="8" fill="#F2C2A6"/></g>
  <text x="260" y="530" font-family="Georgia, serif" font-size="56" fill="#F3EEE4">Lenga Studio</text>
  <text x="262" y="566" font-family="Arial, sans-serif" font-size="18" letter-spacing="5" fill="#F2C2A6">FOTOGRAFÍA · DISEÑO · WEB · REDES — EL CHALTÉN</text>
</svg>`);
await sharp(path.join(SRC, "chalten/atardecer-cordon-torre.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: ogLogo }])
  .jpeg({ quality: 82 })
  .toFile(path.resolve("public/og.jpg"));
console.log("✓ og.jpg");
