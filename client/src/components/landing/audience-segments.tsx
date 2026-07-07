'use client';

import {
  AUDIENCE_SEGMENTS,
  type AudienceSegment,
  type Tone,
} from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';
import { CtaLink } from './ui';
import { CheckIcon } from './icons';

const TONE_STYLES: Record<
  Tone,
  {
    card: string;
    iconChip: string;
    title: string;
    subtitle: string;
    benefit: string;
    check: string;
  }
> = {
  brand: {
    card: 'bg-brand-gradient text-white shadow-xl',
    iconChip: 'bg-white/15 text-white',
    title: 'text-white',
    subtitle: 'text-brand-100',
    benefit: 'text-white',
    check: 'bg-white/20 text-white',
  },
  saffron: {
    card: 'border-2 border-saffron-200 bg-saffron-50 shadow-sm',
    iconChip: 'bg-saffron-500 text-white',
    title: 'text-ink',
    subtitle: 'text-saffron-700',
    benefit: 'text-ink',
    check: 'bg-saffron-500 text-white',
  },
};

export function AudienceSegments() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {AUDIENCE_SEGMENTS.map((segment, index) => (
            <Reveal key={segment.id} delay={index * 120}>
              <SegmentCard segment={segment} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SegmentCard({ segment }: { segment: AudienceSegment }) {
  const { t } = useLanguage();
  const styles = TONE_STYLES[segment.tone];
  const { Icon } = segment;
  const CtaIcon = segment.cta.Icon;

  return (
    <div
      id={segment.id}
      className={`flex h-full flex-col rounded-3xl p-8 sm:p-10 ${styles.card}`}
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.iconChip}`}
      >
        <Icon className="h-7 w-7" />
      </span>
      <h3 className={`mt-6 text-2xl font-extrabold sm:text-3xl ${styles.title}`}>
        {t(segment.title.en, segment.title.hi)}
      </h3>
      <p lang="hi" className={`text-lg font-semibold ${styles.subtitle}`}>
        {t(segment.subtitle.en, segment.subtitle.hi)}
      </p>
      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {segment.benefits.map((benefit) => (
          <li key={benefit.en} className={`flex items-start gap-3 text-base font-medium ${styles.benefit}`}>
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${styles.check}`}
            >
              <CheckIcon className="h-4 w-4" />
            </span>
            {t(benefit.en, benefit.hi)}
          </li>
        ))}
      </ul>
      <CtaLink href={segment.cta.href} variant={segment.cta.variant} className="mt-8 w-full sm:w-auto">
        <CtaIcon className="h-5 w-5" />
        {t(segment.cta.label.en, segment.cta.label.hi)}
      </CtaLink>
    </div>
  );
}
