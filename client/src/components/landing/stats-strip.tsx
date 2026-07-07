'use client';

import { STATS } from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';

export function StatsStrip() {
  const { t } = useLanguage();
  return (
    <section aria-label={t('Our reach', 'हमारी पहुँच')} className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STATS.map(({ Icon, value, label }) => (
              <div
                key={label.en}
                className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 px-5 py-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <dd className="text-2xl font-extrabold text-ink sm:text-3xl">{value}</dd>
                  <dt className="text-sm font-semibold text-ink-soft">
                    {t(label.en, label.hi)}
                  </dt>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
        <p className="mt-4 text-center text-xs text-ink-soft">
          {t(
            'Illustrative figures shown for this preview.',
            'यह आँकड़े केवल उदाहरण के लिए हैं।'
          )}
        </p>
      </div>
    </section>
  );
}
