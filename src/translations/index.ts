// import { ar } from "./ar";
// import { en } from "./en";
// import type { Locale } from "@/types/clinic";

// export const translations = { en, ar };

// export type TranslationDictionary = typeof en;

// export function getDictionary(locale: Locale): TranslationDictionary {
//   return translations[locale] ?? translations.en;
// }

import { ar } from "./ar";
import { en } from "./en";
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

  hero: Record<string, string>;
  servicesSection: Record<string, string>;
  footer: Record<string, string>;
};

export const translations: Record<Locale, TranslationDictionary> = {
  en,
  ar,
};

/**
 * Get dictionary based on locale
 */
export function getDictionary(locale: Locale): TranslationDictionary {
  return translations[locale] ?? translations.en;
}