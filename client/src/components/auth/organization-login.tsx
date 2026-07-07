'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LanguageProvider, useLanguage } from '@/components/landing/language-context';
import { Logo } from '@/components/landing/logo';
import { LanguageToggle } from '@/components/language-toggle';
import { TextInput, Button } from '@/components/register/form-controls';
import { PhoneIcon, LockIcon, EyeIcon, EyeOffIcon } from '@/components/landing/icons';
import { useLogin, useSendOtp } from '@/hooks/use-auth';
import { setToken } from '@/lib/auth';

const MOBILE_RE = /^[6-9]\d{9}$/;

export default function OrganizationLogin() {
  return (
    <LanguageProvider>
      <LoginInner />
    </LanguageProvider>
  );
}

function LoginInner() {
  const { t } = useLanguage();
  const router = useRouter();
  const loginMutation = useLogin();
  const sendOtpMutation = useSendOtp();

  const [method, setMethod] = useState<'otp' | 'password'>('otp');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [touchedMobile, setTouchedMobile] = useState(false);

  const mobileValid = MOBILE_RE.test(mobile);
  const mobileError =
    touchedMobile && !mobileValid
      ? t('Enter a valid 10-digit mobile number', 'मान्य 10 अंकों का मोबाइल नंबर दर्ज करें')
      : undefined;

  const apiError =
    (loginMutation.error as Error | null)?.message ||
    (sendOtpMutation.error as Error | null)?.message ||
    undefined;

  const onSuccess = (token: string) => {
    setToken(token);
    router.replace('/dashboard');
  };

  const handleSendOtp = () => {
    setTouchedMobile(true);
    if (!mobileValid) return;
    sendOtpMutation.mutate(mobile, { onSuccess: () => setOtpSent(true) });
  };

  const handleLogin = () => {
    setTouchedMobile(true);
    if (!mobileValid) return;
    const body =
      method === 'password' ? { mobile, password } : { mobile, otp };
    loginMutation.mutate(body, { onSuccess: (res) => onSuccess(res.token) });
  };

  const busy = loginMutation.isPending;

  const switchMethod = (next: 'otp' | 'password') => {
    setMethod(next);
    setOtpSent(false);
    loginMutation.reset();
    sendOtpMutation.reset();
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-hero-gradient px-4 py-12">
      <div className="absolute right-4 top-4">
        <LanguageToggle />
      </div>

      <div className="w-full max-w-md rounded-3xl border border-brand-100 bg-white p-8 shadow-xl sm:p-10">
        <div className="flex justify-center">
          <Link href="/" aria-label={t('Udaan home', 'उड़ान होम')}>
            <Logo />
          </Link>
        </div>

        <h1 className="mt-8 text-center text-2xl font-extrabold text-ink">
          {t('Log in to your organization', 'अपनी संस्था में लॉगिन करें')}
        </h1>
        <p lang="hi" className="text-center text-sm font-semibold text-brand-700">
          {t('Welcome back', 'वापसी पर स्वागत है')}
        </p>

        {/* Method toggle */}
        <div className="mt-6 grid grid-cols-2 gap-1 rounded-full bg-brand-50 p-1 ring-1 ring-brand-100">
          {(['otp', 'password'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMethod(m)}
              aria-pressed={method === m}
              className={`min-h-11 rounded-full text-sm font-semibold transition ${
                method === m ? 'bg-brand-700 text-white shadow' : 'text-brand-800 hover:bg-brand-100'
              }`}
            >
              {m === 'otp' ? t('Login with OTP', 'ओटीपी से लॉगिन') : t('Password', 'पासवर्ड')}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <TextInput
            id="login-mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel"
            icon={PhoneIcon}
            required
            label={t('Mobile number', 'मोबाइल नंबर')}
            placeholder="9876543210"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
            onBlur={() => setTouchedMobile(true)}
            error={mobileError}
          />

          {method === 'password' ? (
            <>
              <TextInput
                id="login-password"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                icon={LockIcon}
                required
                label={t('Password', 'पासवर्ड')}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              <Button variant="primary" onClick={handleLogin} disabled={busy || !password}>
                {busy ? t('Logging in…', 'लॉगिन हो रहा है…') : t('Login', 'लॉगिन')}
              </Button>
            </>
          ) : !otpSent ? (
            <Button
              variant="accent"
              onClick={handleSendOtp}
              disabled={sendOtpMutation.isPending || !mobileValid}
            >
              {sendOtpMutation.isPending ? t('Sending…', 'भेज रहे हैं…') : t('Send OTP', 'ओटीपी भेजें')}
            </Button>
          ) : (
            <>
              <TextInput
                id="login-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                label={t('Enter OTP', 'ओटीपी दर्ज करें')}
                hint={t('For this demo, enter any 6 digits.', 'इस डेमो के लिए, कोई भी 6 अंक दर्ज करें।')}
                placeholder="••••••"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              />
              <Button variant="primary" onClick={handleLogin} disabled={busy || otp.length !== 6}>
                {busy ? t('Logging in…', 'लॉगिन हो रहा है…') : t('Verify & Login', 'सत्यापित करें और लॉगिन')}
              </Button>
              <button
                type="button"
                onClick={handleSendOtp}
                className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                {t('Resend OTP', 'दोबारा भेजें')}
              </button>
            </>
          )}

          {apiError && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {apiError}
            </p>
          )}
        </div>

        <p className="mt-8 text-center text-sm text-ink-soft">
          {t('New to Udaan?', 'उड़ान पर नए हैं?')}{' '}
          <Link href="/register/employer" className="font-semibold text-brand-700 hover:underline">
            {t('Register your organization', 'अपनी संस्था रजिस्टर करें')}
          </Link>
        </p>
      </div>

      <Link
        href="/"
        className="mt-6 text-sm font-semibold text-ink-soft underline-offset-4 hover:text-brand-700 hover:underline"
      >
        {t('Back to home', 'होम पर वापस')}
      </Link>
    </main>
  );
}
