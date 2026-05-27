'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import Cookies from 'js-cookie';
import enMessages from './messages/en.json';
import arMessages from './messages/ar.json';

export type Locale = 'en' | 'ar';

interface LocaleContextType {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const messages: Record<Locale, Record<string, any>> = {
  en: enMessages,
  ar: arMessages,
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

function getNestedValue(obj: Record<string, any>, path: string): string | undefined {
  const keys = path.split('.');
  let current: any = obj;
  for (const key of keys) {
    if (current === undefined || current === null) return undefined;
    current = current[key];
  }
  return typeof current === 'string' ? current : undefined;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window !== 'undefined') {
      const saved = Cookies.get('locale') || localStorage.getItem('locale');
      if (saved === 'ar' || saved === 'en') return saved;
    }
    return 'en';
  });

  const dir: 'ltr' | 'rtl' = locale === 'ar' ? 'rtl' : 'ltr';

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    Cookies.set('locale', newLocale, { expires: 365 });
    localStorage.setItem('locale', newLocale);
  }, []);

  // Update HTML attributes when locale changes
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    let value = getNestedValue(messages[locale], key);
    
    // Fallback to English if key not found in current locale
    if (value === undefined) {
      value = getNestedValue(messages.en, key);
    }
    
    // Return key if still not found
    if (value === undefined) {
      console.warn(`Translation missing for key: "${key}"`);
      return key;
    }

    // Replace params like {price}, {count}, etc.
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        value = value!.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue));
      });
    }

    return value;
  }, [locale]);

  const contextValue = useMemo(() => ({
    locale,
    dir,
    setLocale,
    t,
  }), [locale, dir, setLocale, t]);

  return (
    <LocaleContext.Provider value={contextValue}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LocaleProvider');
  }
  return context;
}

export { LocaleContext };
