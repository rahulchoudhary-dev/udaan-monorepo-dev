'use client';

import type { Bilingual } from '@/constants/site';
import { useLanguage } from '@/components/landing/language-context';
import { useOptions } from '@/hooks/use-options';
import { useRegistration } from '../registration-context';
import { TextInput, SelectField, OptionCards } from '../form-controls';
import { iconFor } from '../option-icons';
import { UsersIcon, PhoneIcon, MailIcon, ClockIcon } from '@/components/landing/icons';
import { StepIntro } from './step-intro';

export function StepContact() {
  const { t } = useLanguage();
  const { data, setField, fieldError, markTouched } = useRegistration();
  const { data: options } = useOptions();
  const tErr = (e?: Bilingual) => (e ? t(e.en, e.hi) : undefined);

  return (
    <div className="flex flex-col gap-6">
      <StepIntro
        title={t('Contact Person', 'संपर्क व्यक्ति')}
        subtitle={t(
          'Who should applicants reach out to? Only the name is required.',
          'आवेदक किससे संपर्क करें? सिर्फ नाम ज़रूरी है।'
        )}
      />

      <TextInput
        id="contactName"
        icon={UsersIcon}
        required
        label={t('Contact person full name', 'संपर्क व्यक्ति का पूरा नाम')}
        placeholder={t('e.g. Anita Sharma', 'जैसे अनीता शर्मा')}
        value={data.contactName}
        onChange={(e) => setField('contactName', e.target.value)}
        onBlur={() => markTouched('contactName')}
        error={tErr(fieldError('contactName'))}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="designation"
          label={t('Designation / role', 'पद / भूमिका')}
          placeholder={t('Select designation', 'पद चुनें')}
          value={data.designation}
          onChange={(v) => setField('designation', v)}
          options={(options?.designations ?? []).map((o) => ({
            value: o.value,
            label: t(o.label.en, o.label.hi),
          }))}
        />
        <TextInput
          id="contactNumber"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          icon={PhoneIcon}
          label={t('Contact number (call / WhatsApp)', 'संपर्क नंबर (कॉल / व्हाट्सएप)')}
          hint={t('Can be different from your login number.', 'लॉगिन नंबर से अलग हो सकता है।')}
          placeholder="9876543210"
          value={data.contactNumber}
          onChange={(e) => setField('contactNumber', e.target.value.replace(/\D/g, ''))}
          onBlur={() => markTouched('contactNumber')}
          error={tErr(fieldError('contactNumber'))}
        />
      </div>

      <TextInput
        id="contactEmail"
        type="email"
        icon={MailIcon}
        label={t('Email (optional)', 'ईमेल (वैकल्पिक)')}
        placeholder="hr@example.com"
        value={data.contactEmail}
        onChange={(e) => setField('contactEmail', e.target.value)}
        onBlur={() => markTouched('contactEmail')}
        error={tErr(fieldError('contactEmail'))}
      />

      <OptionCards
        legend={t('Preferred contact method', 'पसंदीदा संपर्क तरीका')}
        value={data.preferredContactMethod}
        onSelect={(v) => setField('preferredContactMethod', v)}
        options={(options?.contactMethods ?? []).map((o) => ({
          value: o.value,
          label: t(o.label.en, o.label.hi),
          Icon: iconFor(o.icon) ?? PhoneIcon,
        }))}
      />

      <TextInput
        id="preferredTimings"
        icon={ClockIcon}
        label={t('Preferred contact timings (optional)', 'संपर्क का पसंदीदा समय (वैकल्पिक)')}
        placeholder={t('e.g. 10 AM – 6 PM', 'जैसे सुबह 10 – शाम 6')}
        value={data.preferredTimings}
        onChange={(e) => setField('preferredTimings', e.target.value)}
      />
    </div>
  );
}
