"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { GvsContent, GvsUiStrings, Locale } from "@/types/gvs";
import {
  BOTTLENECK_LABELS,
  LOCALIZED_CONTENT,
  LOCALIZED_UI,
  SUPPORTED_LOCALES,
} from "@/data/gvsTranslations";
import type { BottleneckOption } from "@/types/gvs";

const STORAGE_KEY = "gvs-locale";

function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "sv" || value === "nl" || value === "ar";
}

export interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  content: GvsContent;
  ui: GvsUiStrings;
  getBottleneckLabel: (option: BottleneckOption) => string;
}

const DEFAULT_VALUE: LanguageContextValue = {
  locale: "en",
  dir: "ltr",
  setLocale: () => {},
  content: LOCALIZED_CONTENT.en,
  ui: LOCALIZED_UI.en,
  getBottleneckLabel: (option) => BOTTLENECK_LABELS.en[option] ?? option,
};

const LanguageContext = createContext<LanguageContextValue>(DEFAULT_VALUE);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const dir = locale === "ar" ? "rtl" : "ltr";
  const content = LOCALIZED_CONTENT[locale];
  const ui = LOCALIZED_UI[locale];
  const getBottleneckLabel = useCallback(
    (option: BottleneckOption) => BOTTLENECK_LABELS[locale][option] ?? option,
    [locale]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir,
        setLocale,
        content,
        ui,
        getBottleneckLabel,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export { SUPPORTED_LOCALES };
