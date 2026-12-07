// Studio contact details.
// WhatsApp in international format without "+" or spaces: 54 9 + area code without 0 + number without 15.
// The first entry in `people` is the main number: the one used by the general buttons (header, packages, floating).
const people = [
  {
    id: "alex",
    name: "Alex",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "5491138997032",
    whatsappDisplay: "+54 9 11 3899-7032",
    // Portrait crop for the Contact avatar: center of the face (in % of the photo) and zoom.
    face: { x: 53, y: 73, zoom: 4 },
  },
  {
    id: "agostina",
    name: "Agostina",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_AGOSTINA ?? "5492615636880",
    whatsappDisplay: "+54 9 261 563-6880",
    face: { x: 25, y: 40, zoom: 3.8 },
  },
].filter((p) => p.whatsapp);

export type Person = (typeof people)[number];

export const site = {
  name: "Lenga Studio",
  // Public address (canonical, sitemap, Open Graph, structured data). Resolved in next.config.ts:
  // NEXT_PUBLIC_SITE_URL (custom domain) → Vercel production domain → intended domain.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lengastudio.com",
  people,
  whatsapp: people[0]?.whatsapp ?? "",
  email: "info.lengastudio@gmail.com",
  instagram: { handle: "lengastudio.ar", url: "https://www.instagram.com/lengastudio.ar/" },
  location: "Mendoza y El Chaltén, Argentina",
};

export function whatsappHref(message: string, number: string = site.whatsapp) {
  if (!number) return "#contacto";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
