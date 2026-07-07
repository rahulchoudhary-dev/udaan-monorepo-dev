'use client';

import { TESTIMONIALS } from '@/constants/landing-content';
import { useLanguage } from './language-context';
import { Reveal } from './reveal';
import { SectionHeading, Pill } from './ui';
import { StarIcon } from './icons';

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow={<Pill tone="saffron">{t('Real stories', 'असली कहानियाँ')}</Pill>}
            titleEn="Trusted by workers and shop owners"
            titleHi="कामगारों और दुकानदारों का भरोसा"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name.en} delay={(index % 3) * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-brand-100 bg-white p-6 shadow-sm sm:p-7">
                <div
                  className="flex items-center gap-1 text-saffron-400"
                  aria-label={t('5 out of 5 stars', '5 में से 5 सितारे')}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">
                  &ldquo;{t(item.quote.en, item.quote.hi)}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold text-white ${item.avatarClass}`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">
                      {t(item.name.en, item.name.hi)}
                    </span>
                    <span className="block text-xs font-medium text-ink-soft">
                      {t(item.role.en, item.role.hi)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
