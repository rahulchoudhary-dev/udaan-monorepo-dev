'use client';

import { STEPS, TOTAL_STEPS } from '@/constants/employer-registration';
import { useLanguage } from '@/components/landing/language-context';
import { CheckIcon } from '@/components/landing/icons';
import { useRegistration } from './registration-context';

export function WizardProgress() {
  const { t } = useLanguage();
  const { step, maxReached, goTo } = useRegistration();
  const current = STEPS[step];
  const percent = Math.round(((step + 1) / TOTAL_STEPS) * 100);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink-soft">
          {t('Step', 'चरण')} {step + 1} {t('of', '/')} {TOTAL_STEPS}
        </p>
        <p className="truncate text-sm font-bold text-brand-700">
          {t(current.title.en, current.title.hi)}
        </p>
      </div>

      {/* Thin progress bar */}
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-100">
        <div
          className="h-full rounded-full bg-brand-600 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Full stepper (desktop) */}
      <ol className="mt-6 hidden items-start justify-between sm:flex">
        {STEPS.map((s, i) => {
          const done = i < step;
          const active = i === step;
          const reachable = i <= maxReached;
          const Icon = s.Icon;
          return (
            <li key={s.id} className="relative flex flex-1 flex-col items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute -left-1/2 top-5 z-0 h-0.5 w-full ${
                    i <= step ? 'bg-brand-500' : 'bg-brand-100'
                  }`}
                />
              )}
              <button
                type="button"
                onClick={() => goTo(i)}
                disabled={!reachable}
                aria-current={active ? 'step' : undefined}
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition ${
                  done
                    ? 'bg-brand-600 text-white'
                    : active
                      ? 'bg-white text-brand-700 ring-2 ring-brand-600'
                      : 'bg-brand-50 text-ink-soft'
                } ${reachable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
              >
                {done ? <CheckIcon className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
              </button>
              <span
                className={`mt-2 max-w-24 text-center text-xs font-semibold ${
                  active ? 'text-brand-800' : 'text-ink-soft'
                }`}
              >
                {t(s.short.en, s.short.hi)}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Dots (mobile) */}
      <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            disabled={i > maxReached}
            aria-label={`${t('Step', 'चरण')} ${i + 1}: ${t(s.short.en, s.short.hi)}`}
            aria-current={i === step ? 'step' : undefined}
            className={`h-2.5 rounded-full transition-all ${
              i === step ? 'w-6 bg-brand-600' : i < step ? 'w-2.5 bg-brand-400' : 'w-2.5 bg-brand-100'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
