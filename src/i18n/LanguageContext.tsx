import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '../locales/en.json';
import hi from '../locales/hi.json';
import mr from '../locales/mr.json';
import { CategoryFilter, Product } from '../types';

export type LanguageCode = 'en' | 'hi' | 'mr';

export type TranslationBundle = typeof en;

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English' },
  { code: 'hi', shortLabel: 'हि', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'mr', shortLabel: 'म', nativeName: 'मराठी', englishName: 'Marathi' },
];

const BUNDLES: Record<LanguageCode, TranslationBundle> = {
  en,
  hi: hi as TranslationBundle,
  mr: mr as TranslationBundle,
};

export interface LocalizedProductCopy {
  name: string;
  subtitle: string;
  microHeader: string;
  originTag: string;
  originRegion: string;
  description: string;
  tastingNotes: string[];
}

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: TranslationBundle;
  getCategoryLabel: (cat: CategoryFilter) => string;
  getCategorySubtitle: (cat: Exclude<CategoryFilter, 'All Products'>) => string;
  getProductCopy: (product: Product) => LocalizedProductCopy;
  formatText: (template: string, vars: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_lang_v1');
      if (saved === 'en' || saved === 'hi' || saved === 'mr') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('krushimitraa_lang_v1', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const t = BUNDLES[lang];
    return {
      lang,
      setLang: setLangState,
      t,
      getCategoryLabel: (cat) => t.categories[cat] ?? cat,
      getCategorySubtitle: (cat) => t.categorySubtitles[cat] ?? '',
      getProductCopy: (product) => {
        const entry = (t.products as Record<string, LocalizedProductCopy | undefined>)[product.id];
        if (entry) return entry;
        return {
          name: product.name,
          subtitle: product.subtitle,
          microHeader: product.microHeader,
          originTag: product.originTag,
          originRegion: product.originRegion,
          description: product.description,
          tastingNotes: product.tastingNotes,
        };
      },
      formatText: (template, vars) =>
        Object.entries(vars).reduce(
          (acc, [key, val]) => acc.replaceAll(`{${key}}`, String(val)),
          template
        ),
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
