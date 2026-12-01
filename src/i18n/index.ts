'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { en } from './locales/en';
import { vi } from './locales/vi';
import { Language, LocalizedText, TranslationDictionary } from './types';

export type { Language, LocalizedText, TranslationDictionary };

const LANGUAGE_STORAGE_KEY = 'pixel_wedding_adventure_lang_v1';

const DICTIONARIES: Record<Language, TranslationDictionary> = {
  vi,
  en,
};

export function getTranslations(language: Language): TranslationDictionary {
  return DICTIONARIES[language] ?? DICTIONARIES.vi;
}

export function pickLocalized(text: LocalizedText, language: Language): string {
  return text[language] ?? text.vi;
}

export function formatTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template
  );
}

function loadSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'vi';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'vi';
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  l: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('vi');

  useEffect(() => {
    const saved = loadSavedLanguage();
    if (saved !== 'vi') {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = language;
    document.title = DICTIONARIES[language].meta.pageTitle;
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: DICTIONARIES[language],
      l: (text: LocalizedText) => text[language] ?? text.vi,
    }),
    [language, setLanguage]
  );

  return React.createElement(LanguageContext.Provider, { value }, children);
};

export function useTranslation(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return ctx;
}
