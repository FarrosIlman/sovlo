"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DICTIONARY, type Locale, type Translations } from "@/data/i18n";

const STORAGE_KEY = "sovlo_locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectSystemLocale(): Locale {
  if (typeof navigator === "undefined") return "id";

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const lang of candidates) {
    if (!lang) continue;
    const base = lang.toLowerCase().split(/[-_]/)[0];
    if (base === "id" || base === "in") return "id";
    if (base === "en") return "en";
  }

  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        setLocaleState(saved);
        return;
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }

    setLocaleState(detectSystemLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = DICTIONARY[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: DICTIONARY[locale],
    }),
    [locale, setLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
