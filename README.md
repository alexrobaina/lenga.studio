# Lenga Studio — website

Next.js 16 (App Router) exported as a **100% static** site. Bilingual: Spanish at `/` and English at `/en/`.

Concept: **"Un día en El Chaltén"** (A day in El Chaltén). Scrolling walks through a mountain day in watercolor. It starts with dawn over the Fitz Roy and ends with night on the glacier and the mountain hut at sunset. The illustrations are SVGs with watercolor filters. The photos are always real and presented as such.

## Usage

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # generates out/ (optimizes the photos first)
npm run illustrations  # re-"bakes" the watercolors (only if you change src/components/scenes/*; requires Chrome)
npx serve out -l 3001   # to see the real (fast) version. `npm run dev` is much slower: don't use it to judge speed
```

To publish, upload the `out/` folder to any static host: Netlify, Vercel, Cloudflare Pages or an FTP server. No server needed.

**Vercel**: the project is the `web/` folder (Root Directory = `web` if the repository includes all of `lenga-studio`). The originals in `../04-fotos` aren't uploaded: the build uses the photos already generated in `public/img` and `src/content/images.generated.json`, so those files have to be in the repository. Whenever you change photos, run `npm run images` on your machine and commit the new files.

## Before publishing (to do)

Everything is in `src/content/site.ts`:

- **WhatsApp** (`site.people`): Alex `5491138997032` (main number: used by the header, the packages and the floating button) and Agostina `5492615636880`. Contact and the footer show both. They can be overridden with `NEXT_PUBLIC_WHATSAPP` and `NEXT_PUBLIC_WHATSAPP_AGOSTINA` in `.env.local` or on the host. `whatsappDisplay` is how each number is displayed, and `face` is the portrait crop (face center in % and zoom) shown in the Contact button.
- **Email**: `info.lengastudio@gmail.com`. No social networks on the site until they exist.
- **Domain**: `lengastudio.com`, connected on 24/11/2026. It's registered at Squarespace (DNS: A record `@` → `216.198.79.1` and CNAME `www` → `8ce32f725e02b703.vercel-dns-017.com`) and added to the `lenga-studio` project on Vercel. `www` redirects with a 308 to `lengastudio.com`. robots.txt and the sitemap are generated with the build's address. Google Search Console: domain property `lengastudio.com` in Alex's account (verified with a `google-site-verification` TXT record at Squarespace: don't delete it) and sitemap submitted.
- **About ("Nosotros")**: shows the portraits from `../04-fotos/todas/equipo/alex.jpg` and `agostina.jpg`. To change them, replace the files and run `npm run images`. The roles shown under each portrait are edited in `dictionaries.ts` → `about.team`.
- **Food ("Gastronomía")**: the 5 photos come from Alex's "Food" project on Behance, in `../04-fotos/todas/gastronomia/`. Four are from a shoot for a bar in Buenos Aires (2016) and the salad is from 2011. The site publishes them at 1600 px max.
- **Permissions**: photos with people need their consent. The CAM summit photo was left out until there is permission.

## SEO

- **Site address**: resolved automatically in `next.config.ts`. Uses `NEXT_PUBLIC_SITE_URL` if set; otherwise, on Vercel it takes the project's production domain. When there's a custom domain, connect it on Vercel (or set `NEXT_PUBLIC_SITE_URL=https://domain`) and publish again.
- **Metadata** (`src/lib/metadata.ts`): title and description per language, canonical, hreflang `es` / `en` / `x-default`, Open Graph and X with an image, permission for Google to show large images.
- **Structured data** (`src/lib/structuredData.ts`): the studio as a professional service in El Chaltén and Mendoza, with its packages and services, the team (first-year students at the EPGAMT), the site, the page and each photo with authorship (Google Images).
- **Files for search engines** (generated at build time): `/sitemap.xml` with both versions and all the photos, `/robots.txt`, `/manifest.webmanifest` and `/llms.txt` (summary for AI assistants).
- **Google Search Console**: verify the site with `NEXT_PUBLIC_GSC_VERIFICATION=<code>` (the "HTML tag" method) and submit `/sitemap.xml`.
- **Cache**: `vercel.json` gives `/art` and `/img` a 30-day cache. If a photo is replaced under the same name, it may take a while to show up: better to use a new name.
- The copy search engines see is in `dictionaries.ts`: if the home title or description changes, keep "El Chaltén" and "fotógrafos / fotografía".

## Structure

```
src/content/dictionaries.ts   All ES / EN copy
src/content/site.ts           Contact and studio details
src/components/               One section per file (Hero, Services, Works, Process…)
src/components/scenes/        Source SVG illustrations (fitzroy, night, ridge, refuge, blots)
scripts/render-illustrations  Renders them once with Chrome → public/art/*.avif|webp (+ mobile crop)
src/components/WatercolorDefs Shared watercolor filters (wc-1…6, wc-soft, wc-fine, wc-round, cloud, torn)
scripts/optimize-images.mjs   Photos → AVIF + WebP at 480/800/1200/1600 px + placeholder + og.jpg
```

### Adding or changing photos

1. Copy the photo to `../04-fotos/todas/<series>/`.
2. Add it to the `PHOTOS` list in `scripts/optimize-images.mjs` and run `npm run images`.
3. Use it in `src/content/gallery.ts` (`CHALTEN`, `FOOD_COLS` or `MENDOZA_COLS`) and add its description in `dictionaries.ts` → `photos`, in both languages.

## Page structure

Two pages for two audiences, so each sales message leads to the page that speaks to whoever receives it. The routes are in `src/content/routes.ts` and each page's photos in `src/content/gallery.ts` (`GALLERY`).

- **Home, for businesses** (`/` and `/en/`): opening landscape → **packages by goal** (each one opens WhatsApp with the message written) → work (El Chaltén: mountain hut, snowfalls and the Torre; food in Buenos Aires) → "your business could be next" band → how we work → band for agencies and guides that leads to Expeditions → about → contact.
- **Expeditions, for agencies and guides** (`/expediciones/` and `/en/expeditions/`): night on the glacier → how we work with agencies → glacier gallery → trips in Mendoza → about (with the EPGAMT up front) → contact with the WhatsApp message for expeditions.

Each page has its own title and description for Google (`meta` and `expPage.meta` in `dictionaries.ts`), its canonical and its version in the other language. The floating WhatsApp button shows from the end of the opening landscape until Contact.

## Motion

- **No intro**: the landscape assembles in a second and the page is usable from the start. Scrolling is the browser's native scroll, without inertia.
- **Opening landscape**: watercolor layers with scroll and mouse parallax, the sky goes from dawn to day, a cloud on the summit and a few lenga leaves. No people.
- **Photos**: they appear "bleeding" in like wet watercolor.
- **Work**: pinned horizontal gallery on desktop, carousel on mobile, photo viewer with keyboard support.
- **How we work**: a dotted trail that draws itself with the scroll, over torn paper.
- **Expeditions**: night on the glacier with stars, a shooting star and a lit tent; below, the edge of a lenga forest that blends into the next section.
- **Contact**: a wooden mountain hut painted in watercolor at the foot of the Fitz Roy, among lengas; smoke, a lit window and snow.

Everything respects `prefers-reduced-motion`.

## Why the watercolors are images

The watercolor filters (turbulence, displacement and edges) are very expensive for the browser. Computed live, they made the animations stutter. Now they are computed only once when baking, and the site only moves images, always at 60 frames per second. Each layer has a vertical crop for mobile. The full hero weighs about 180 KB on desktop and about 90 KB on mobile (AVIF).

## Weight

- Illustrations: inlined in the HTML as SVG (about 34 KB compressed).
- Photos: lazy-loaded, in AVIF or WebP depending on the browser.
- JavaScript: about 250 KB compressed (React, Next and Motion).
