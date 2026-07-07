'use client';

import { useState } from 'react';
import { PRIMARY_NAV } from '@/constants/navigation';
import { useLanguage } from './language-context';
import { Logo } from './logo';
import { CtaLink } from './ui';
import { MenuIcon, CloseIcon, LoginIcon, UserPlusIcon } from './icons';

function LanguageToggle({ className = '' }: { className?: string }) {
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

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-cream/90 backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
        aria-label="Main"
      >
        <a href="#top" onClick={close} aria-label={t('Udaan home', 'उड़ान होम')}>
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-brand-50 hover:text-brand-800"
              >
                {t(link.label.en, link.label.hi)}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <CtaLink href="/login" variant="outline" className="px-5 py-2 text-sm">
            <LoginIcon className="h-4 w-4" />
            {t('Login', 'लॉगिन')}
          </CtaLink>
          <CtaLink href="/register" variant="accent" className="px-5 py-2 text-sm">
            <UserPlusIcon className="h-4 w-4" />
            {t('Register', 'रजिस्टर')}
          </CtaLink>
        </div>

        {/* Mobile actions: keep Register tappable + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <CtaLink href="/register" variant="accent" className="px-4 py-2 text-sm">
            {t('Register', 'रजिस्टर')}
          </CtaLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('Close menu', 'मेनू बंद करें') : t('Open menu', 'मेनू खोलें')}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-white text-brand-800"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-brand-100 bg-cream px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {PRIMARY_NAV.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-ink transition hover:bg-brand-50"
                >
                  {t(link.label.en, link.label.hi)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <LanguageToggle className="self-start" />
            <CtaLink href="/login" variant="outline" onClick={close}>
              <LoginIcon className="h-5 w-5" />
              {t('Login', 'लॉगिन')}
            </CtaLink>
            <CtaLink href="/register" variant="accent" onClick={close}>
              <UserPlusIcon className="h-5 w-5" />
              {t('Register Free', 'मुफ्त रजिस्टर करें')}
            </CtaLink>
          </div>
        </div>
      )}
    </header>
  );
}
