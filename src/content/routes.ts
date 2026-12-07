import type { Lang } from "./dictionaries";

// Two pages for two audiences: local businesses (home) and agencies and guides (expeditions).
// Each sales message links to the page that speaks to whoever receives it.
export type Page = "home" | "expeditions";

export const ROUTES: Record<Lang, Record<Page, string>> = {
  es: { home: "/", expeditions: "/expediciones/" },
  en: { home: "/en/", expeditions: "/en/expeditions/" },
};

export const otherLang = (lang: Lang): Lang => (lang === "es" ? "en" : "es");
