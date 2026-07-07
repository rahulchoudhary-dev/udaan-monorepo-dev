'use client';

import { useLanguage, DualText } from './language-context';
import { Reveal } from './reveal';
import { CtaLink } from './ui';
import { UserPlusIcon, LoginIcon } from './icons';

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-cta-gradient px-6 py-14 text-center shadow-xl sm:px-10 lg:py-16">
            {/* Decorative accents */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-saffron-500/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-400/20 blur-2xl" />

            <div className="relative mx-auto max-w-2xl">
              <DualText
                as="h2"
                en="Ready to start?"
                hi="शुरू करने के लिए तैयार हैं?"
                primaryClassName="text-3xl font-extrabold text-white sm:text-4xl"
                secondaryClassName="mt-2 text-xl font-semibold text-brand-100"
              />
              <p className="mt-4 text-base leading-relaxed text-brand-100 sm:text-lg">
                {t(
                  'Join thousands of workers and local shops already building a better livelihood — for free.',
                  'हज़ारों कामगारों और स्थानीय दुकानों से जुड़ें जो पहले से बेहतर रोज़गार बना रहे हैं — मुफ्त में।'
                )}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <CtaLink href="/register" variant="accent" className="w-full sm:w-auto">
                  <UserPlusIcon className="h-5 w-5" />
                  {t('Register Free', 'मुफ्त रजिस्टर करें')}
                </CtaLink>
                <CtaLink href="/login" variant="outline-light" className="w-full sm:w-auto">
                  <LoginIcon className="h-5 w-5" />
                  {t('Login', 'लॉगिन')}
                </CtaLink>
              </div>

              <div className="mt-8 flex flex-col items-center gap-2">
                <span className="text-sm font-medium text-brand-100">
                  {t('Or download the app', 'या ऐप डाउनलोड करें')}
                </span>
                <GooglePlayBadge />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Placeholder Google Play store badge. */
function GooglePlayBadge() {
  const { t } = useLanguage();
  return (
    <a
      href="#"
      aria-label={t('Get it on Google Play (coming soon)', 'Google Play पर पाएं (जल्द आ रहा है)')}
      className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink px-4 py-2.5 text-white ring-1 ring-white/15 transition hover:bg-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
    >
      <svg viewBox="0 0 512 512" className="h-7 w-7" aria-hidden="true">
        <path fill="#00d2ff" d="M47 24 289 256 47 488a26 26 0 0 1-15-24V48a26 26 0 0 1 15-24Z" />
        <path fill="#00e676" d="M47 24a26 26 0 0 1 26 3l248 143-64 64Z" />
        <path fill="#ffea00" d="M385 214l64 37c19 11 19 39 0 50l-64 37-72-81Z" />
        <path fill="#ff3d00" d="M47 488a26 26 0 0 0 26-3l248-143-64-64Z" />
      </svg>
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wide text-white/70">
          {t('Get it on', 'इससे पाएं')}
        </span>
        <span className="block text-base font-bold">Google Play</span>
      </span>
    </a>
  );
}
