"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "uk" | "fi" | "en";

// Single source of truth: module-level current locale (synced by LocaleProvider)
let currentLocale: Locale = "uk";

/** Returns the current locale. Use in components or outside React; kept in sync by LocaleProvider. */
export function getCurrentLocale(): Locale {
  return currentLocale;
}

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

const STORAGE_KEY = "site-locale";

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "uk";
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s === "uk" || s === "fi" || s === "en") return s;
  } catch {
    // ignore
  }
  return "uk";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);

  useEffect(() => {
    currentLocale = locale;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // ignore
    }
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): { locale: Locale; setLocale: (locale: Locale) => void } {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: "uk",
      setLocale: () => {},
    };
  }
  return ctx;
}
