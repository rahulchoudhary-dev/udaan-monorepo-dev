'use client';

import { useLanguage } from './landing/language-context';

/** Shared English / हिंदी switch. Used in the landing navbar and the wizard. */
export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const optionClass = (active: boolean) =>
    `min-h-9 rounded-full px-3 py-1 text-sm font-semibold transition ${
      active ? 'bg-brand-700 text-white shadow' : 'text-brand-800 hover:bg-brand-100'
    }`;

  return (
    <div
      className={`inline-flex items-center rounded-full bg-brand-50 p-1 ring-1 ring-brand-100 ${className}`}
      role="group"
      aria-label="Language / भाषा"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={optionClass(lang === 'en')}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        aria-pressed={lang === 'hi'}
        lang="hi"
        className={optionClass(lang === 'hi')}
      >
        हिंदी
      </button>
    </div>
  );
}
