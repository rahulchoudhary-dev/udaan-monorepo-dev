'use client';

import { siteConfig } from '@/constants/site';
import { FOOTER_COLUMNS } from '@/constants/navigation';
import { useLanguage } from './language-context';
import { Logo } from './logo';
import { PhoneIcon, ChatIcon, GlobeIcon } from './icons';

const SOCIAL_LINKS = [
  { label: 'WhatsApp', Icon: ChatIcon },
  { label: 'Call', Icon: PhoneIcon },
  { label: 'Website', Icon: GlobeIcon },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-brand-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {t(siteConfig.tagline.en, siteConfig.tagline.hi)}
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading.en} aria-label={col.heading.en}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                {t(col.heading.en, col.heading.hi)}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label.en}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-ink-soft transition hover:text-brand-700"
                    >
                      {t(link.label.en, link.label.hi)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact + languages */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
              {t('Get in touch', 'संपर्क करें')}
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-soft">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 font-medium transition hover:text-brand-700"
                >
                  <ChatIcon className="h-4 w-4" /> {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-medium transition hover:text-brand-700"
                >
                  <PhoneIcon className="h-4 w-4" /> {siteConfig.contact.phoneLabel}
                </a>
              </li>
            </ul>
            <h4 className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink">
              <GlobeIcon className="h-4 w-4 text-brand-600" />
              {t('Languages', 'भाषाएँ')}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {siteConfig.languages.map((lng) => (
                <span
                  key={lng}
                  className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800"
                >
                  {lng}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-brand-100 pt-6 sm:flex-row">
          <p className="text-xs text-ink-soft">
            © 2026 {siteConfig.name}. {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}
          </p>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition hover:bg-brand-100"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
