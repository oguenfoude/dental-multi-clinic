"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getDictionary, type TranslationDictionary } from "@/translations";
import type { Locale } from "@/types/clinic";

type Theme = "light" | "dark" | "system";

type AppContextValue = {
  locale: Locale;
  direction: "ltr" | "rtl";
  dictionary: TranslationDictionary;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const storedLocale = window.localStorage.getItem("medical-platform-locale") as Locale | null;
    const storedTheme = window.localStorage.getItem("medical-platform-theme") as Theme | null;

    if (storedLocale === "en" || storedLocale === "ar" || storedLocale === "fr") {
      setLocaleState(storedLocale);
    }

    if (storedTheme === "light" || storedTheme === "dark" || storedTheme === "system") {
      setThemeState(storedTheme);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      setResolvedTheme(theme === "system" ? (media.matches ? "dark" : "light") : theme);
    };

    applyTheme();
    media.addEventListener("change", applyTheme);

    return () => media.removeEventListener("change", applyTheme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem("medical-platform-locale", nextLocale);
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    window.localStorage.setItem("medical-platform-theme", nextTheme);
  }, []);

  const value = useMemo<AppContextValue>(() => ({
    locale,
    direction: locale === "ar" ? "rtl" : "ltr",
    dictionary: getDictionary(locale),
    setLocale,
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme: () => setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }), [locale, resolvedTheme, setLocale, setTheme, theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside AppProviders");
  }

  return context;
}
