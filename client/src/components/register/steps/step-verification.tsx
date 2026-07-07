'use client';

import type { Bilingual } from '@/constants/site';
import { useLanguage } from '@/components/landing/language-context';
import { useOptions } from '@/hooks/use-options';
import { useRegistration } from '../registration-context';
import {
  TextInput,
  SelectField,
  CheckboxRow,
  FileUpload,
  InfoHint,
} from '../form-controls';
import { FileTextIcon, IdCardIcon, AwardIcon, CheckIcon } from '@/components/landing/icons';
import { StepIntro } from './step-intro';

export function StepVerification() {
  const { t } = useLanguage();
  const { data, setField, fieldError, markTouched, agreeError, verifiedUnlocked } =
    useRegistration();
  const { data: options } = useOptions();
  const tErr = (e?: Bilingual) => (e ? t(e.en, e.hi) : undefined);

  return (
    <div className="flex flex-col gap-6">
      <StepIntro
        title={t('Verification & Agreement', 'सत्यापन और सहमति')}
        subtitle={t(
          'These details are optional but unlock the Verified Employer badge.',
          'ये जानकारी वैकल्पिक है पर सत्यापित नियोक्ता बैज दिलाती है।'
        )}
      />

      {/* Verified badge status */}
      <div
        className={`flex items-center gap-3 rounded-2xl border p-4 ${
          verifiedUnlocked
            ? 'border-brand-200 bg-brand-50'
            : 'border-dashed border-brand-200 bg-brand-50/40'
        }`}
      >
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
            verifiedUnlocked ? 'bg-brand-gradient text-white' : 'bg-white text-brand-400'
          }`}
        >
          {verifiedUnlocked ? <CheckIcon className="h-6 w-6" /> : <AwardIcon className="h-6 w-6" />}
        </span>
        <div>
          <p className="text-sm font-bold text-ink">
            {verifiedUnlocked
              ? t('Verified Employer badge unlocked!', 'सत्यापित नियोक्ता बैज अनलॉक!')
              : t('Verified Employer badge', 'सत्यापित नियोक्ता बैज')}
          </p>
          <p className="text-xs text-ink-soft">
            {verifiedUnlocked
              ? t('Your profile will show a verified badge after review.', 'समीक्षा के बाद आपकी प्रोफाइल पर सत्यापित बैज दिखेगा।')
              : t('Add a registration number, a photo and an ID proof to unlock.', 'अनलॉक करने के लिए रजिस्ट्रेशन नंबर, फोटो और आईडी प्रूफ जोड़ें।')}
          </p>
        </div>
      </div>

      <SelectField
        id="legalEntityType"
        label={t('Legal entity type', 'कानूनी इकाई का प्रकार')}
        placeholder={t('Select type', 'प्रकार चुनें')}
        value={data.legalEntityType}
        onChange={(v) => setField('legalEntityType', v)}
        options={(options?.legalEntityTypes ?? []).map((o) => ({
          value: o.value,
          label: t(o.label.en, o.label.hi),
        }))}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          id="gstin"
          label={t('GSTIN (optional)', 'GSTIN (वैकल्पिक)')}
          placeholder="22AAAAA0000A1Z5"
          value={data.gstin}
          onChange={(e) => setField('gstin', e.target.value.toUpperCase())}
          onBlur={() => markTouched('gstin')}
          error={tErr(fieldError('gstin'))}
          labelExtra={
            <InfoHint
              label={t('About GSTIN', 'GSTIN के बारे में')}
              text={t(
                'GSTIN is the 15-character GST tax number printed on your GST certificate.',
                'GSTIN आपके जीएसटी प्रमाणपत्र पर छपा 15 अक्षरों का टैक्स नंबर है।'
              )}
            />
          }
        />
        <TextInput
          id="udyam"
          label={t('Udyam / MSME number (optional)', 'उद्यम / एमएसएमई नंबर (वैकल्पिक)')}
          placeholder="UDYAM-MP-00-0000000"
          value={data.udyam}
          onChange={(e) => setField('udyam', e.target.value.toUpperCase())}
          labelExtra={
            <InfoHint
              label={t('About Udyam', 'उद्यम के बारे में')}
              text={t(
                'Udyam is the free government registration for small businesses (MSME).',
                'उद्यम छोटे व्यवसायों (एमएसएमई) के लिए मुफ्त सरकारी रजिस्ट्रेशन है।'
              )}
            />
          }
        />
        <TextInput
          id="pan"
          label={t('PAN (optional)', 'पैन (वैकल्पिक)')}
          placeholder="AAAAA0000A"
          value={data.pan}
          onChange={(e) => setField('pan', e.target.value.toUpperCase())}
          onBlur={() => markTouched('pan')}
          error={tErr(fieldError('pan'))}
        />
        <TextInput
          id="licenseNumber"
          icon={FileTextIcon}
          label={t('License / registration no. (optional)', 'लाइसेंस / रजिस्ट्रेशन नं. (वैकल्पिक)')}
          hint={t('For hospitals, schools, etc.', 'अस्पताल, स्कूल आदि के लिए।')}
          placeholder={t('Registration number', 'रजिस्ट्रेशन नंबर')}
          value={data.licenseNumber}
          onChange={(e) => setField('licenseNumber', e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          id="authorizedPersonName"
          icon={IdCardIcon}
          label={t('Authorized person name (optional)', 'अधिकृत व्यक्ति का नाम (वैकल्पिक)')}
          placeholder={t('Name on the ID proof', 'आईडी प्रूफ पर नाम')}
          value={data.authorizedPersonName}
          onChange={(e) => setField('authorizedPersonName', e.target.value)}
        />
        <FileUpload
          id="idProof"
          label={t('Upload ID proof (optional)', 'आईडी प्रूफ अपलोड करें (वैकल्पिक)')}
          encouragedText={t('For verified badge', 'सत्यापित बैज के लिए')}
          accept="image/*,application/pdf"
          fileName={data.idProofName}
          onSelect={(name) => setField('idProofName', name)}
        />
      </div>

      {/* Agreements */}
      <div className="flex flex-col gap-4 rounded-2xl border border-brand-100 bg-brand-50/40 p-4 sm:p-5">
        <CheckboxRow
          id="agreeTerms"
          required
          checked={data.agreeTerms}
          onChange={(v) => {
            setField('agreeTerms', v);
            markTouched('agreeTerms');
          }}
          error={tErr(agreeError())}
          label={
            <>
              {t('I agree to the', 'मैं सहमत हूँ')}{' '}
              <a href="#" className="font-semibold text-brand-700 underline underline-offset-2">
                {t('Terms & Conditions', 'नियम व शर्तें')}
              </a>{' '}
              {t('and', 'और')}{' '}
              <a href="#" className="font-semibold text-brand-700 underline underline-offset-2">
                {t('Privacy Policy', 'गोपनीयता नीति')}
              </a>
            </>
          }
        />
        <CheckboxRow
          id="consentContact"
          checked={data.consentContact}
          onChange={(v) => setField('consentContact', v)}
          label={t(
            'I consent to be contacted by applicants and Udaan.',
            'मैं आवेदकों और उड़ान द्वारा संपर्क किए जाने की सहमति देता/देती हूँ।'
          )}
        />
      </div>
    </div>
  );
}
