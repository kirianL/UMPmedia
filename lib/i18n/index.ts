import type { Dictionary, Locale, PortfolioFiltersDictionary } from "./types";
import { es } from "./es";
import { en } from "./en";

const DICTIONARIES: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? es;
}

export function isValidLocale(value: string): value is Locale {
  return value === "es" || value === "en";
}

const CATEGORY_FILTER_KEY: Record<string, keyof PortfolioFiltersDictionary> = {
  Producción: "production",
  Fotografía: "photography",
  Branding: "branding",
  Contenido: "content",
};

export function translatePortfolioCategory(
  category: string,
  filters: PortfolioFiltersDictionary,
): string {
  const key = CATEGORY_FILTER_KEY[category];
  return key ? filters[key] : category;
}

export type { Dictionary, Locale } from "./types";
export { es, en };
