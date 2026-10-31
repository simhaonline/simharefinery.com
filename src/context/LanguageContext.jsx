import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'simha_refinery_lang';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', native: 'English', flag: '🇬🇧' },
  { code: 'ar', label: 'العربية', short: 'عربي', native: 'العربية', flag: '🇦🇪' },
  { code: 'fr', label: 'Français', short: 'FR', native: 'Français', flag: '🇫🇷' }
];

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (saved === 'en' || saved === 'ar' || saved === 'fr')) {
        return saved;
      }
      // Check browser locale preference
      if (typeof navigator !== 'undefined' && navigator.language) {
        const navLang = navigator.language.toLowerCase();
        if (navLang.startsWith('ar')) return 'ar';
        if (navLang.startsWith('fr')) return 'fr';
      }
    } catch {
      // LocalStorage access fallback
    }
    return 'en';
  });

  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = language === 'ar';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore
    }
    document.documentElement.lang = language;
    document.documentElement.dir = dir;

    if (isRTL) {
      document.body.classList.add('rtl');
      if (!document.getElementById('simha-arabic-fonts')) {
        const link = document.createElement('link');
        link.id = 'simha-arabic-fonts';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Cairo:wght@600;700&display=swap';
        document.head.appendChild(link);
      }
    } else {
      document.body.classList.remove('rtl');
    }
  }, [language, dir, isRTL]);

  const setLanguage = (newLang) => {
    if (newLang === 'en' || newLang === 'ar' || newLang === 'fr') {
      setLanguageState(newLang);
    }
  };

  /**
   * Safe nested key lookup with fallback
   * Example: t('nav.services') or t('hero.title')
   */
  const t = (path, fallback = '') => {
    if (!path) return fallback;

    const resolve = (obj, p) => {
      const parts = p.split('.');
      let cur = obj;
      for (const part of parts) {
        if (cur && typeof cur === 'object' && part in cur) {
          cur = cur[part];
        } else {
          return undefined;
        }
      }
      return typeof cur === 'string' ? cur : undefined;
    };

    // 1. Try active language
    const val = resolve(translations[language], path);
    if (val !== undefined) return val;

    // 2. Try English fallback
    const enVal = resolve(translations.en, path);
    if (enVal !== undefined) return enVal;

    // 3. User fallback or path
    return fallback || path;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, isRTL, t, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
