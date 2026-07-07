'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/landing/language-context';
import { Logo } from '@/components/landing/logo';
import { CtaLink } from '@/components/landing/ui';
import {
  CheckIcon,
  BriefcaseIcon,
  LoginIcon,
  ShieldCheckIcon,
  ClockIcon,
} from '@/components/landing/icons';
import { useRegistration } from './registration-context';

export function SuccessScreen() {
  const { t } = useLanguage();
  const { data, verifiedUnlocked } = useRegistration();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-hero-gradient px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-brand-100 bg-white p-8 text-center shadow-xl sm:p-10">
        <div className="flex justify-center">
          <Logo />
        </div>

        <span className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-white shadow-lg">
          <CheckIcon className="h-9 w-9" />
        </span>

        <h1 className="mt-6 text-2xl font-extrabold text-ink sm:text-3xl">
          {t('Registration submitted!', 'रजिस्ट्रेशन सबमिट हो गया!')}
        </h1>
        <p lang="hi" className="mt-1 text-base font-semibold text-brand-700">
          {t('Verification pending', 'सत्यापन बाकी है')}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          {data.orgName
            ? t(
                `Thanks, ${data.orgName}! Our team will review your details, usually within 24 hours.`,
                `धन्यवाद, ${data.orgName}! हमारी टीम आपकी जानकारी की समीक्षा करेगी, आमतौर पर 24 घंटे में।`
              )
            : t(
                'Thanks! Our team will review your details, usually within 24 hours.',
                'धन्यवाद! हमारी टीम आपकी जानकारी की समीक्षा करेगी, आमतौर पर 24 घंटे में।'
              )}
        </p>

        {/* Verified badge status */}
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-left">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
            {verifiedUnlocked ? <ShieldCheckIcon className="h-6 w-6" /> : <ClockIcon className="h-6 w-6" />}
          </span>
          <p className="text-sm font-medium text-ink">
            {verifiedUnlocked
              ? t(
                  'You qualify for the Verified Employer badge — it appears after review.',
                  'आप सत्यापित नियोक्ता बैज के योग्य हैं — यह समीक्षा के बाद दिखेगा।'
                )
              : t(
                  'Add registration documents later to earn the Verified Employer badge.',
                  'सत्यापित नियोक्ता बैज पाने के लिए बाद में दस्तावेज़ जोड़ें।'
                )}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <CtaLink href="#" variant="accent" className="w-full">
            <BriefcaseIcon className="h-5 w-5" />
            {t('Post your first job', 'अपनी पहली नौकरी पोस्ट करें')}
          </CtaLink>
          <CtaLink href="/login" variant="outline" className="w-full">
            <LoginIcon className="h-5 w-5" />
            {t('Go to Login', 'लॉगिन पर जाएं')}
          </CtaLink>
        </div>

        <Link
          href="/"
          className="mt-6 inline-block text-sm font-semibold text-ink-soft underline-offset-4 hover:text-brand-700 hover:underline"
        >
          {t('Back to home', 'होम पर वापस')} · <span lang="hi">उड़ान</span>
        </Link>
      </div>
    </main>
  );
}
