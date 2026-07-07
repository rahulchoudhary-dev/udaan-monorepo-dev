'use client';

import { SAFETY_POINTS } from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';
import { SectionHeading, Pill } from './ui';
import { ShieldCheckIcon } from './icons';

export function TrustSafety() {
  const { t } = useLanguage();

  return (
    <section className="bg-brand-soft-gradient">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow={<Pill>{t('Trust & safety', 'भरोसा और सुरक्षा')}</Pill>}
              titleEn="Safe, honest and built on trust"
              titleHi="सुरक्षित, ईमानदार और भरोसे पर बना"
              subtitle={t(
                'Udaan is a platform you can trust. We work hard to keep every job real and every shop genuine.',
                'उड़ान एक ऐसा मंच है जिस पर आप भरोसा कर सकते हैं। हम हर नौकरी असली और हर दुकान भरोसेमंद रखने की कोशिश करते हैं।'
              )}
            />
            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <ShieldCheckIcon className="h-8 w-8" />
              </span>
              <div>
                <p className="text-base font-extrabold text-ink">
                  {t('Verified Employer badge', 'सत्यापित नियोक्ता बैज')}
                </p>
                <p className="text-sm text-ink-soft">
                  {t('Look for this before you apply.', 'अप्लाई करने से पहले इसे ज़रूर देखें।')}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {SAFETY_POINTS.map(({ Icon, title, description }, index) => (
              <Reveal key={title.en} delay={(index % 2) * 100}>
                <div className="h-full rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{title.en}</h3>
                  <p lang="hi" className="text-sm font-semibold text-brand-700">
                    {title.hi}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {t(description.en, description.hi)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
