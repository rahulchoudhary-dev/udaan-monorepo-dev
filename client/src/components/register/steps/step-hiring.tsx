'use client';

import { useLanguage } from '@/components/landing/language-context';
import { useOptions } from '@/hooks/use-options';
import type { ApiOption } from '@/services/options.service';
import { useRegistration } from '../registration-context';
import { TextInput, ChipGroup, PerkCard } from '../form-controls';
import { iconFor } from '../option-icons';
import { RupeeIcon, GiftIcon } from '@/components/landing/icons';
import { StepIntro } from './step-intro';

export function StepHiring() {
  const { t } = useLanguage();
  const { data, setField, toggleArrayValue } = useRegistration();
  const { data: options } = useOptions();
  const chip = (o: ApiOption) => ({ value: o.value, label: t(o.label.en, o.label.hi) });

  return (
    <div className="flex flex-col gap-6">
      <StepIntro
        title={t('Hiring Needs & Perks', 'भर्ती ज़रूरतें और सुविधाएँ')}
        subtitle={t(
          'All optional — but sharing perks attracts more, better workers.',
          'सब वैकल्पिक — पर सुविधाएँ बताने से ज़्यादा और बेहतर कामगार आते हैं।'
        )}
      />

      <ChipGroup
        legend={t('Roles you typically hire for', 'आप आमतौर पर किन पदों पर भर्ती करते हैं')}
        options={(options?.hiringRoles ?? []).map(chip)}
        selected={data.roles}
        onToggle={(v) => toggleArrayValue('roles', v)}
      />

      <ChipGroup
        legend={t('Employment types offered', 'रोज़गार के प्रकार')}
        options={(options?.employmentTypes ?? []).map(chip)}
        selected={data.employmentTypes}
        onToggle={(v) => toggleArrayValue('employmentTypes', v)}
      />

      <div>
        <span className="text-sm font-semibold text-ink">
          {t('Typical salary range offered (₹ / month)', 'सामान्य वेतन सीमा (₹ / माह)')}
        </span>
        <div className="mt-2.5 grid grid-cols-2 gap-4">
          <TextInput
            id="salaryMin"
            type="text"
            inputMode="numeric"
            icon={RupeeIcon}
            label={t('Minimum', 'न्यूनतम')}
            placeholder="8,000"
            value={data.salaryMin}
            onChange={(e) => setField('salaryMin', e.target.value.replace(/[^\d]/g, ''))}
          />
          <TextInput
            id="salaryMax"
            type="text"
            inputMode="numeric"
            icon={RupeeIcon}
            label={t('Maximum', 'अधिकतम')}
            placeholder="15,000"
            value={data.salaryMax}
            onChange={(e) => setField('salaryMax', e.target.value.replace(/[^\d]/g, ''))}
          />
        </div>
      </div>

      <ChipGroup
        legend={t('Working hours / shift pattern', 'काम के घंटे / शिफ्ट')}
        options={(options?.shiftPatterns ?? []).map(chip)}
        selected={data.shiftPatterns}
        onToggle={(v) => toggleArrayValue('shiftPatterns', v)}
      />

      {/* Perks */}
      <div>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-saffron-100 text-saffron-600">
            <GiftIcon className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold text-ink">
            {t('Perks & benefits offered', 'दी जाने वाली सुविधाएँ और लाभ')}
          </span>
        </div>
        <p className="mt-1 text-xs text-ink-soft">
          {t('Tap all that apply. This really stands out to workers.', 'जो लागू हों उन्हें चुनें। यह कामगारों को खास दिखता है।')}
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {(options?.perks ?? []).map((perk) => (
            <PerkCard
              key={perk.value}
              label={t(perk.label.en, perk.label.hi)}
              Icon={iconFor(perk.icon) ?? GiftIcon}
              checked={data.perks.includes(perk.value)}
              onToggle={() => toggleArrayValue('perks', perk.value)}
            />
          ))}
        </div>
      </div>

      <TextInput
        id="otherPerks"
        label={t('Other perks (optional)', 'अन्य सुविधाएँ (वैकल्पिक)')}
        placeholder={t('Anything else you offer…', 'आप और क्या देते हैं…')}
        value={data.otherPerks}
        onChange={(e) => setField('otherPerks', e.target.value)}
      />
    </div>
  );
}
