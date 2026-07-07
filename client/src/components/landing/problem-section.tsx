'use client';

import { PROBLEM_CARDS, type ProblemCard as ProblemCardData } from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';
import { SectionHeading, Pill } from './ui';
import { CheckIcon } from './icons';

export function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow={<Pill tone="saffron">{t('The everyday problem', 'रोज़ की मुश्किल')}</Pill>}
            titleEn="Good work and good staff are hard to find nearby"
            titleHi="पास में अच्छा काम और अच्छा स्टाफ ढूँढना मुश्किल है"
            subtitle={t(
              'Whether you need a job or need helping hands for your shop, Udaan makes it simple.',
              'चाहे आपको नौकरी चाहिए या दुकान के लिए मदद — उड़ान इसे आसान बनाता है।'
            )}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROBLEM_CARDS.map((card, index) => (
            <Reveal key={card.title.en} delay={index * 120}>
              <ProblemCard card={card} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ card }: { card: ProblemCardData }) {
  const { t } = useLanguage();
  const accent =
    card.tone === 'brand'
      ? { chip: 'bg-brand-100 text-brand-700', check: 'text-brand-600' }
      : { chip: 'bg-saffron-100 text-saffron-600', check: 'text-saffron-500' };
  const { Icon } = card;

  return (
    <div className="h-full rounded-3xl border border-brand-100 bg-white p-7 shadow-sm transition hover:shadow-md sm:p-8">
      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent.chip}`}>
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-2xl font-extrabold text-ink">{card.title.en}</h3>
      <p lang="hi" className="text-lg font-semibold text-brand-700">
        {card.title.hi}
      </p>
      <p className="mt-3 text-base leading-relaxed text-ink-soft">{t(card.body.en, card.body.hi)}</p>
      <ul className="mt-5 flex flex-col gap-2.5">
        {card.points.map((point) => (
          <li key={point.en} className="flex items-start gap-2.5 text-sm font-medium text-ink">
            <CheckIcon className={`mt-0.5 h-5 w-5 shrink-0 ${accent.check}`} />
            {t(point.en, point.hi)}
          </li>
        ))}
      </ul>
    </div>
  );
}
