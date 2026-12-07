import type { NextConfig } from "next";

// Public site address, fixed at build time so the server and the browser use the same one:
// NEXT_PUBLIC_SITE_URL (custom domain) → Vercel production domain → intended domain.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "https://lengastudio.com"
).replace(/\/+$/, "");

// 100% static site: `npm run build` generates the `out/` folder,
// which can be uploaded to any host (Netlify, Vercel, Cloudflare Pages, an FTP server).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
};

export default nextConfig;
