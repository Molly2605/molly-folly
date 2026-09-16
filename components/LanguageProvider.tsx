'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Locale = 'es' | 'en';

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('es');

  useEffect(() => {
    const savedLocale = window.localStorage.getItem('portfolio-locale');
    if (savedLocale === 'en' || savedLocale === 'es') {
      document.documentElement.lang = savedLocale;
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (nextLocale: Locale) => {
    window.localStorage.setItem('portfolio-locale', nextLocale);
    document.documentElement.lang = nextLocale;
    setLocaleState(nextLocale);
  };

  const value = useMemo(() => ({ locale, setLocale }), [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}

export function TranslatedText({ es, en }: { es: string; en: string }) {
  const { locale } = useLanguage();
  return <>{locale === 'en' ? en : es}</>;
}
