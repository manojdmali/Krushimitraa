import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import mr from '../locales/mr.json';
import hi from '../locales/hi.json';
import en from '../locales/en.json';
import { CategoryFilter, CropKey, DistrictKey, ProblemKey, Product } from '../types';

export type LanguageCode = 'mr' | 'hi' | 'en';

export type TranslationBundle = typeof en;

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'mr', shortLabel: 'मराठी', nativeName: 'मराठी', englishName: 'Marathi' },
  { code: 'hi', shortLabel: 'हिंदी', nativeName: 'हिंदी', englishName: 'Hindi' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English' },
];

const BUNDLES: Record<LanguageCode, TranslationBundle> = {
  mr: mr as TranslationBundle,
  hi: hi as TranslationBundle,
  en,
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
  hasChosenLanguage: boolean;
  confirmLanguage: (code: LanguageCode) => void;
  district: DistrictKey;
  setDistrict: (d: DistrictKey) => void;
  t: TranslationBundle;
  getCategoryLabel: (cat: CategoryFilter) => string;
  getCategorySubtitle: (cat: Exclude<CategoryFilter, 'All Products'>) => string;
  getCropLabel: (crop: CropKey) => string;
  getProblemLabel: (problem: ProblemKey) => string;
  getDistrictLabel: (district: DistrictKey) => string;
  getProductCopy: (product: Product) => LocalizedProductCopy;
  formatText: (template: string, vars: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_lang_v1');
      if (saved === 'mr' || saved === 'hi' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'mr';
  });

  const [hasChosenLanguage, setHasChosenLanguage] = useState<boolean>(() => {
    try {
      return localStorage.getItem('krushimitraa_lang_chosen_v1') === 'true';
    } catch {
      return false;
    }
  });

  const [district, setDistrictState] = useState<DistrictKey>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_district_v1') as DistrictKey | null;
      if (saved) return saved;
    } catch {
      // ignore storage errors
    }
    return 'nashik';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('krushimitraa_lang_v1', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('krushimitraa_district_v1', district);
    } catch {
      // ignore storage errors
    }
  }, [district]);

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    setHasChosenLanguage(true);
    try {
      localStorage.setItem('krushimitraa_lang_chosen_v1', 'true');
    } catch {
      // ignore storage errors
    }
  };

  const confirmLanguage = (code: LanguageCode) => {
    setLang(code);
  };

  const value = useMemo<LanguageContextValue>(() => {
    const t = BUNDLES[lang];
    return {
      lang,
      setLang,
      hasChosenLanguage,
      confirmLanguage,
      district,
      setDistrict: setDistrictState,
      t,
      getCategoryLabel: (cat) => t.categories[cat] ?? cat,
      getCategorySubtitle: (cat) => t.categorySubtitles[cat] ?? '',
      getCropLabel: (crop) => t.crops[crop] ?? crop,
      getProblemLabel: (problem) => t.problems[problem] ?? problem,
      getDistrictLabel: (d) => t.districts[d] ?? d,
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
  }, [lang, hasChosenLanguage, district]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
