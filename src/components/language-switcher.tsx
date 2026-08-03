"use client";

import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { dictionary, locale, setLocale } = useApp();

  return (
    <button
      type="button"
      onClick={() => setLocale(locale === "en" ? "ar" : locale === "ar" ? "fr" : "en")}
      className={cn("focus-ring inline-flex h-10 items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 text-sm font-semibold text-[rgb(var(--foreground))] transition hover:-translate-y-0.5 hover:border-[rgb(var(--primary))]", className)}
      aria-label={dictionary.actions.switchLanguage}
      title={dictionary.actions.switchLanguage}
    >
      <icons.languages size={17} aria-hidden="true" />
      <span>{dictionary.labels.language}</span>
    </button>
  );
}
