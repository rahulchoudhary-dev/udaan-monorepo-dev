'use client';

import { FLOWS, type Flow } from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';
import { SectionHeading, Pill } from './ui';
import { ArrowRightIcon } from './icons';

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="bg-brand-soft-gradient">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow={<Pill>{t('Simple & fast', 'आसान और तेज़')}</Pill>}
            titleEn="How it works"
            titleHi="यह कैसे काम करता है"
            subtitle={t(
              'Three easy steps for everyone — no complicated forms, no confusion.',
              'सबके लिए तीन आसान कदम — कोई मुश्किल फॉर्म नहीं, कोई उलझन नहीं।'
            )}
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-10">
          {FLOWS.map((flow, index) => (
            <Reveal key={flow.label.en} delay={index * 120}>
              <FlowRow flow={flow} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlowRow({ flow }: { flow: Flow }) {
  const badge = flow.tone === 'brand' ? 'bg-brand-700 text-white' : 'bg-saffron-500 text-white';
  const circle =
    flow.tone === 'brand' ? 'bg-brand-100 text-brand-700' : 'bg-saffron-100 text-saffron-600';

  return (
    <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
      <span className={`inline-flex rounded-full px-4 py-1.5 text-sm font-bold ${badge}`}>
        {flow.label.en} · <span lang="hi">{flow.label.hi}</span>
      </span>
      <ol className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-2">
        {flow.steps.map(({ Icon, label }, index) => (
          <li key={label.en} className="relative flex sm:flex-col">
            <div className="flex items-start gap-4 sm:flex-col sm:items-center sm:text-center">
              <div className="relative">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${circle}`}>
                  <Icon className="h-7 w-7" />
                </span>
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                  {index + 1}
                </span>
              </div>
              <div className="sm:mt-3">
                <p className="text-base font-bold text-ink">{label.en}</p>
                <p lang="hi" className="text-sm font-semibold text-brand-700">
                  {label.hi}
                </p>
              </div>
            </div>
            {index < flow.steps.length - 1 && (
              <ArrowRightIcon className="absolute -right-1 top-4 hidden h-6 w-6 text-brand-300 sm:block" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
