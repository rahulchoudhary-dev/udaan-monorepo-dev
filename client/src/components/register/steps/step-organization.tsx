'use client';

import type { Bilingual } from '@/constants/site';
import { useLanguage } from '@/components/landing/language-context';
import { useOptions } from '@/hooks/use-options';
import type { ApiOption } from '@/services/options.service';
import { useRegistration } from '../registration-context';
import { TextInput, TextArea, SelectField, FileUpload } from '../form-controls';
import { BuildingIcon, CalendarIcon, LinkIcon } from '@/components/landing/icons';
import { StepIntro } from './step-intro';

export function StepOrganization() {
  const { t } = useLanguage();
  const { data, setField, fieldError, markTouched } = useRegistration();
  const { data: options } = useOptions();
  const tErr = (e?: Bilingual) => (e ? t(e.en, e.hi) : undefined);
  const opt = (o: ApiOption) => ({ value: o.value, label: t(o.label.en, o.label.hi) });

  return (
    <div className="flex flex-col gap-6">
      <StepIntro
        title={t('Organization Details', 'संस्था का विवरण')}
        subtitle={t(
          'Tell workers who you are. Only the name and category are required.',
          'कामगारों को बताएं आप कौन हैं। सिर्फ नाम और श्रेणी ज़रूरी है।'
        )}
      />

      <TextInput
        id="orgName"
        icon={BuildingIcon}
        required
        label={t('Organization / Business name', 'संस्था / व्यवसाय का नाम')}
        placeholder={t('e.g. Sharma Cloth Store', 'जैसे शर्मा क्लॉथ स्टोर')}
        value={data.orgName}
        onChange={(e) => setField('orgName', e.target.value)}
        onBlur={() => markTouched('orgName')}
        error={tErr(fieldError('orgName'))}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="category"
          required
          label={t('Business category', 'व्यवसाय की श्रेणी')}
          placeholder={t('Choose a category', 'श्रेणी चुनें')}
          value={data.category}
          onChange={(v) => {
            setField('category', v);
            markTouched('category');
          }}
          options={(options?.businessCategories ?? []).map(opt)}
          error={tErr(fieldError('category'))}
        />
        <SelectField
          id="orgSize"
          label={t('Organization size', 'संस्था का आकार')}
          placeholder={t('Select size', 'आकार चुनें')}
          value={data.orgSize}
          onChange={(v) => setField('orgSize', v)}
          options={(options?.organizationSizes ?? []).map(opt)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          id="yearEstablished"
          type="text"
          inputMode="numeric"
          maxLength={4}
          icon={CalendarIcon}
          label={t('Year established (optional)', 'स्थापना वर्ष (वैकल्पिक)')}
          placeholder="2015"
          value={data.yearEstablished}
          onChange={(e) => setField('yearEstablished', e.target.value.replace(/\D/g, ''))}
        />
        <TextInput
          id="website"
          type="url"
          icon={LinkIcon}
          label={t('Website / social link (optional)', 'वेबसाइट / सोशल लिंक (वैकल्पिक)')}
          placeholder="https://"
          value={data.website}
          onChange={(e) => setField('website', e.target.value)}
        />
      </div>

      <TextArea
        id="about"
        label={t('About the organization (optional)', 'संस्था के बारे में (वैकल्पिक)')}
        placeholder={t(
          'A line or two about your business and the kind of team you want.',
          'अपने व्यवसाय और अपनी टीम के बारे में एक-दो पंक्तियाँ।'
        )}
        value={data.about}
        onChange={(e) => setField('about', e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FileUpload
          id="logo"
          label={t('Logo (optional)', 'लोगो (वैकल्पिक)')}
          fileName={data.logoName}
          onSelect={(name) => setField('logoName', name)}
        />
        <FileUpload
          id="premisesPhoto"
          label={t('Premises / shop photo', 'दुकान / परिसर की फोटो')}
          encouragedText={t('Builds trust', 'भरोसा बढ़ाता है')}
          hint={t(
            'A real photo helps verification and gets more applicants.',
            'असली फोटो सत्यापन में मदद करती है और ज़्यादा आवेदक लाती है।'
          )}
          fileName={data.premisesPhotoName}
          onSelect={(name) => setField('premisesPhotoName', name)}
        />
      </div>
    </div>
  );
}
