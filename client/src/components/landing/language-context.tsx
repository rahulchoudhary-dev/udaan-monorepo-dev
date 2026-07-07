'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { siteConfig } from '@/constants/site';

export type Lang = 'en' | 'hi';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Returns the English or Hindi string based on the active language. */
  t: (en: string, hi: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = siteConfig.storageKeys.language;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  // Restore the visitor's previous choice on mount. Deferred to the next frame
  // so the update happens after hydration (avoids a hydration mismatch and the
  // set-state-in-effect anti-pattern).
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== 'hi' && stored !== 'en') return;
    const id = requestAnimationFrame(() => {
      setLangState(stored);
      document.documentElement.lang = stored;
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
  }, []);

  const t = useCallback(
    (en: string, hi: string) => (lang === 'hi' ? hi : en),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

/**
 * Renders both languages at once (primary = active language, secondary = the
 * other). Used where the design intentionally shows English + Hindi together,
 * e.g. the hero headline and feature labels.
 */
export function DualText({
  en,
  hi,
  as: Tag = 'span',
  className = '',
  primaryClassName = '',
  secondaryClassName = '',
}: {
  en: string;
  hi: string;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  primaryClassName?: string;
  secondaryClassName?: string;
}) {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  return (
    <Tag className={className}>
      <span lang={isHi ? 'hi' : 'en'} className={`block ${primaryClassName}`}>
        {isHi ? hi : en}
      </span>
      <span lang={isHi ? 'en' : 'hi'} className={`block ${secondaryClassName}`}>
        {isHi ? en : hi}
      </span>
    </Tag>
  );
}
