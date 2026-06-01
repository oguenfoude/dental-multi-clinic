import { ar } from "./ar";
import { en } from "./en";
import type { Locale } from "@/types/clinic";

export const translations = { en, ar };

export type TranslationDictionary = typeof en;

export function getDictionary(locale: Locale): TranslationDictionary {
  return translations[locale] ?? translations.en;
}
