import { ar } from "./ar";
import { en } from "./en";
import { fr } from "./fr";
import type { Locale } from "@/types/clinic";

/**
 * Define the structure ONLY (not literal values)
 * This avoids TypeScript conflicts between languages
 */
export type TranslationDictionary = {
  navigation: {
    about: string;
    services: string;
    doctor: string;
    gallery: string;
    testimonials: string;
    contact: string;
  };
  actions: Record<string, string>;
  sections: Record<string, string>;
  forms: Record<string, string>;
  labels: Record<string, string>;
  footer: Record<string, string>;
};

export const translations: Record<Locale, TranslationDictionary> = {
  en,
  ar,
  fr,
};

/**
 * Get dictionary based on locale
 */
export function getDictionary(locale: Locale): TranslationDictionary {
  return translations[locale] ?? translations.en;
}
