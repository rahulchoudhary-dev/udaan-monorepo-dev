'use client';

import { useLanguage } from '@/components/landing/language-context';
import { ShieldCheckIcon, SparklesIcon } from '@/components/landing/icons';
import { useRegistration } from './registration-context';

export function CompletenessMeter({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { t } = useLanguage();
  const { completeness } = useRegistration();
  const dark = tone === 'dark';

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className={`font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
          {t('Profile completeness', 'प्रोफाइल पूर्णता')}
        </span>
        <span className={`font-bold ${dark ? 'text-white' : 'text-brand-700'}`}>{completeness}%</span>
      </div>
      <div
        className={`mt-2 h-2.5 w-full overflow-hidden rounded-full ${dark ? 'bg-white/20' : 'bg-brand-100'}`}
        role="progressbar"
        aria-valuenow={completeness}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t('Profile completeness', 'प्रोफाइल पूर्णता')}
      >
        <div
          className="h-full rounded-full bg-saffron-400 transition-all duration-500"
          style={{ width: `${completeness}%` }}
        />
      </div>
    </div>
  );
}

export function VerifiedBadgeCue() {
  const { t } = useLanguage();
  const { verifiedUnlocked } = useRegistration();

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl p-3 ring-1 ${
        verifiedUnlocked ? 'bg-white/15 ring-white/25' : 'bg-white/5 ring-white/10'
      }`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
        {verifiedUnlocked ? <SparklesIcon className="h-5 w-5" /> : <ShieldCheckIcon className="h-5 w-5" />}
      </span>
      <div>
        <p className="text-sm font-bold text-white">
          {verifiedUnlocked
            ? t('Verified badge unlocked', 'सत्यापित बैज अनलॉक')
            : t('Unlock the Verified badge', 'सत्यापित बैज अनलॉक करें')}
        </p>
        <p className="text-xs text-brand-100">
          {verifiedUnlocked
            ? t('Extra trust with nearby workers.', 'पास के कामगारों का ज़्यादा भरोसा।')
            : t('Add registration, a photo and ID proof.', 'रजिस्ट्रेशन, फोटो और आईडी प्रूफ जोड़ें।')}
        </p>
      </div>
    </div>
  );
}
