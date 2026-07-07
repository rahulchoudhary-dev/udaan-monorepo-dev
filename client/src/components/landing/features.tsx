'use client';

import { FEATURES } from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';
import { SectionHeading, Pill } from './ui';

export function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow={<Pill>{t('Why Udaan', 'क्यों उड़ान')}</Pill>}
            titleEn="Built for real life in small towns"
            titleHi="छोटे शहरों की असल ज़िंदगी के लिए बना"
            subtitle={t(
              'Every feature is designed to be simple, honest and easy — even if you are new to smartphones.',
              'हर खूबी को आसान, ईमानदार और सरल बनाया गया है — भले ही आप स्मार्टफोन में नए हों।'
            )}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ Icon, label, description }, index) => (
            <Reveal key={label.en} delay={(index % 4) * 80}>
              <article className="group h-full rounded-3xl border border-brand-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md motion-reduce:hover:translate-y-0">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-gradient group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{label.en}</h3>
                <p lang="hi" className="text-sm font-semibold text-brand-700">
                  {label.hi}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {t(description.en, description.hi)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
