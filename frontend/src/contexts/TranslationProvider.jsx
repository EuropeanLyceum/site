"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/locales";

const DEFAULT_LOCALE = "uk";

const TranslationContext = createContext(null);

export const TranslationProvider = ({ children }) => {
  const [locale, setLocale] = useState(DEFAULT_LOCALE);
  const [hasSeenTooltip, setHasSeenTooltip] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedLocale = localStorage.getItem("locale");

    if (savedLocale && translations[savedLocale]) {
      setLocale(savedLocale);
    } else {
      localStorage.setItem("locale", DEFAULT_LOCALE);
    }

  }, []);

  // Screen readers and hyphenation follow <html lang>; keep it in step with the chosen language.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const changeLanguage = (newLocale) => {
    if (!translations[newLocale]) return;

    setLocale(newLocale);
    localStorage.setItem("locale", newLocale);
  };

  // 🔥 ГОЛОВНА МАГІЯ ТУТ
  const t = (namespace) => (key) => {
    return (
        translations[locale]?.[namespace]?.[key] ??
        // missing English text: show the Ukrainian one rather than a broken "❌ key" label
        translations[DEFAULT_LOCALE]?.[namespace]?.[key] ??
        `❌ ${namespace}.${key}`
    );
  };

  // Render right away in the default locale (server HTML must not be empty: SEO + first paint);
  // a saved non-default locale switches in after mount.

  return (
      <TranslationContext.Provider
          value={{
            locale,
            t,
            changeLanguage,
            hasSeenTooltip,
            setHasSeenTooltip,
          }}
      >
        {children}
      </TranslationContext.Provider>
  );
};

export const useTranslation = (namespace) => {
  const context = useContext(TranslationContext);

  if (!context) {
    throw new Error(
        "useTranslation must be used within TranslationProvider"
    );
  }

  return {
    ...context,
    t: context.t(namespace),
  };
};