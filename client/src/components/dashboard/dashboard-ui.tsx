'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Logo } from '@/components/landing/logo';
import { LanguageToggle } from '@/components/language-toggle';
import { useLanguage } from '@/components/landing/language-context';
import { useLogout } from '@/hooks/use-auth';
import { iconFor } from '@/components/register/option-icons';
import type { IconComponent } from '@/constants/landing-content';
import type { OptionLabel } from '@/services/auth.service';
import { LoginIcon } from '@/components/landing/icons';

/** Sticky app header with Dashboard / Profile navigation, shared by both pages. */
export function DashboardHeader() {
  const { t } = useLanguage();
  const logout = useLogout();
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: t('Dashboard', 'डैशबोर्ड') },
    { href: '/dashboard/profile', label: t('Profile', 'प्रोफाइल') },
  ];

  const linkClass = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition ${
      pathname === href ? 'bg-brand-100 text-brand-800' : 'text-ink-soft hover:bg-brand-50'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-brand-100 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <Logo />
          <nav className="hidden items-center gap-1 sm:flex" aria-label="Dashboard">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 px-3 py-2 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
          >
            <LoginIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{t('Logout', 'लॉगआउट')}</span>
          </button>
        </div>
      </div>
      {/* Mobile nav */}
      <nav className="flex gap-1 border-t border-brand-100 px-3 py-2 sm:hidden" aria-label="Dashboard">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={`flex-1 text-center ${linkClass(l.href)}`}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function AuthLoading({ label }: { label: string }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-hero-gradient">
      <Logo />
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
      <p className="text-sm font-semibold text-ink-soft">{label}</p>
    </main>
  );
}

export function Card({
  title,
  Icon,
  action,
  children,
}: {
  title: string;
  Icon: IconComponent;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-brand-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="inline-flex items-center gap-2 text-base font-extrabold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Icon className="h-5 w-5" />
          </span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Row({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-brand-50 py-2 last:border-0">
      <span className="text-sm text-ink-soft">{label}</span>
      <span className="text-right text-sm font-semibold text-ink">{value || '—'}</span>
    </div>
  );
}

export function Chips({ items, withIcon }: { items: OptionLabel[]; withIcon?: boolean }) {
  const { t } = useLanguage();
  if (items.length === 0) {
    return <p className="text-sm text-ink-soft">{t('None added', 'कुछ नहीं जोड़ा')}</p>;
  }
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const Icon = withIcon ? iconFor(item.icon) : undefined;
        return (
          <span
            key={item.value}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-800"
          >
            {Icon && <Icon className="h-4 w-4" />}
            {t(item.en, item.hi)}
          </span>
        );
      })}
    </div>
  );
}
