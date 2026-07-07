'use client';

import { useState } from 'react';
import type { Bilingual } from '@/constants/site';
import { useLanguage } from '@/components/landing/language-context';
import { useRegistration } from '../registration-context';
import {
  TextInput,
  CheckboxRow,
  OptionCards,
  Button,
} from '../form-controls';
import {
  PhoneIcon,
  MailIcon,
  LockIcon,
  ChatIcon,
  GlobeIcon,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
} from '@/components/landing/icons';
import { StepIntro } from './step-intro';

export function StepAccount() {
  const { t, setLang } = useLanguage();
  const {
    data,
    setField,
    fieldError,
    markTouched,
    otpSent,
    otpValue,
    setOtpValue,
    sendOtp,
    verifyOtp,
  } = useRegistration();
  const [showPw, setShowPw] = useState(false);

  const tErr = (e?: Bilingual) => (e ? t(e.en, e.hi) : undefined);

  return (
    <div className="flex flex-col gap-6">
      <StepIntro
        title={t('Account & Verification', 'खाता और सत्यापन')}
        subtitle={t(
          'Your mobile number is your login. We just need to verify it.',
          'आपका मोबाइल नंबर ही आपका लॉगिन है। हमें बस इसे सत्यापित करना है।'
        )}
      />

      {/* Mobile + OTP */}
      <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-4 sm:p-5">
        <TextInput
          id="mobile"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          autoComplete="tel"
          icon={PhoneIcon}
          required
          label={t('Mobile number', 'मोबाइल नंबर')}
          placeholder="9876543210"
          value={data.mobile}
          onChange={(e) => setField('mobile', e.target.value.replace(/\D/g, ''))}
          onBlur={() => markTouched('mobile')}
          error={tErr(fieldError('mobile'))}
        />

        {data.otpVerified ? (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-100 px-4 py-3 text-sm font-semibold text-brand-800">
            <CheckIcon className="h-5 w-5" />
            {t('Mobile number verified', 'मोबाइल नंबर सत्यापित')}
          </div>
        ) : !otpSent ? (
          <Button variant="accent" className="mt-3 w-full sm:w-auto" onClick={sendOtp}>
            {t('Send OTP', 'ओटीपी भेजें')}
          </Button>
        ) : (
          <div className="mt-3 flex flex-col gap-3">
            <TextInput
              id="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              label={t('Enter OTP', 'ओटीपी दर्ज करें')}
              hint={t(
                'For this demo, enter any 6 digits.',
                'इस डेमो के लिए, कोई भी 6 अंक दर्ज करें।'
              )}
              placeholder="••••••"
              value={otpValue}
              onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={verifyOtp} disabled={otpValue.length !== 6}>
                {t('Verify OTP', 'ओटीपी सत्यापित करें')}
              </Button>
              <button
                type="button"
                onClick={sendOtp}
                className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                {t('Resend OTP', 'दोबारा भेजें')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* WhatsApp */}
      <div className="flex flex-col gap-3">
        <CheckboxRow
          id="whatsapp-same"
          checked={data.whatsappSameAsMobile}
          onChange={(v) => setField('whatsappSameAsMobile', v)}
          label={t('WhatsApp number is same as mobile', 'व्हाट्सएप नंबर मोबाइल जैसा ही है')}
        />
        {!data.whatsappSameAsMobile && (
          <TextInput
            id="whatsapp"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            icon={ChatIcon}
            label={t('WhatsApp number', 'व्हाट्सएप नंबर')}
            placeholder="9876543210"
            value={data.whatsapp}
            onChange={(e) => setField('whatsapp', e.target.value.replace(/\D/g, ''))}
            onBlur={() => markTouched('whatsapp')}
            error={tErr(fieldError('whatsapp'))}
          />
        )}
      </div>

      <TextInput
        id="email"
        type="email"
        autoComplete="email"
        icon={MailIcon}
        label={t('Email (optional)', 'ईमेल (वैकल्पिक)')}
        placeholder="you@example.com"
        value={data.email}
        onChange={(e) => setField('email', e.target.value)}
        onBlur={() => markTouched('email')}
        error={tErr(fieldError('email'))}
      />

      {/* Password (optional) */}
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          id="password"
          type={showPw ? 'text' : 'password'}
          autoComplete="new-password"
          icon={LockIcon}
          label={t('Create password (optional)', 'पासवर्ड बनाएं (वैकल्पिक)')}
          placeholder="••••••"
          value={data.password}
          onChange={(e) => setField('password', e.target.value)}
          onBlur={() => markTouched('password')}
          error={tErr(fieldError('password'))}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              aria-label={showPw ? t('Hide password', 'पासवर्ड छिपाएं') : t('Show password', 'पासवर्ड दिखाएं')}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft hover:bg-brand-50"
            >
              {showPw ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
          }
        />
        <TextInput
          id="confirmPassword"
          type={showPw ? 'text' : 'password'}
          autoComplete="new-password"
          icon={LockIcon}
          label={t('Confirm password', 'पासवर्ड पुष्टि करें')}
          placeholder="••••••"
          value={data.confirmPassword}
          onChange={(e) => setField('confirmPassword', e.target.value)}
          onBlur={() => markTouched('confirmPassword')}
          error={tErr(fieldError('confirmPassword'))}
        />
      </div>

      <OptionCards
        legend={t('Preferred language', 'पसंदीदा भाषा')}
        value={data.preferredLanguage}
        onSelect={(v) => {
          const lang = v === 'hi' ? 'hi' : 'en';
          setField('preferredLanguage', lang);
          setLang(lang);
        }}
        options={[
          { value: 'en', label: 'English', Icon: GlobeIcon },
          { value: 'hi', label: 'हिंदी', Icon: GlobeIcon },
        ]}
      />
    </div>
  );
}
