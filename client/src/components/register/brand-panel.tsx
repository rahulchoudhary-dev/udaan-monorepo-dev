'use client';

import { Logo } from '@/components/landing/logo';
import { useLanguage } from '@/components/landing/language-context';
import { TRUST_POINTS } from '@/constants/employer-registration';
import { CompletenessMeter, VerifiedBadgeCue } from './completeness';

export function BrandPanel() {
  const { t } = useLanguage();

  return (
    <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto bg-cta-gradient px-8 py-10 text-white lg:flex">
      <Logo wordmarkClassName="text-2xl font-extrabold text-white" />

      <div className="mt-10">
        <h1 className="text-3xl font-extrabold leading-tight">
          {t('Register your organization', 'अपनी संस्था रजिस्टर करें')}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-brand-100">
          {t(
            'List your business and start hiring trusted workers who live close to you.',
            'अपना व्यवसाय जोड़ें और पास रहने वाले भरोसेमंद कामगारों को भर्ती करना शुरू करें।'
          )}
        </p>
      </div>

      <ul className="mt-8 flex flex-col gap-5">
        {TRUST_POINTS.map(({ Icon, title, description }) => (
          <li key={title.en} className="flex gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-bold">{t(title.en, title.hi)}</p>
              <p className="text-sm text-brand-100">{t(description.en, description.hi)}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-4 pt-8">
        <CompletenessMeter tone="dark" />
        <VerifiedBadgeCue />
      </div>
    </aside>
  );
}
