'use client';

import Link from 'next/link';
import { LanguageProvider, useLanguage } from '@/components/landing/language-context';
import { Logo } from '@/components/landing/logo';
import { LanguageToggle } from '@/components/language-toggle';
import { useOptions } from '@/hooks/use-options';
import { useCreateOrganization } from '@/hooks/use-create-organization';
import { TOTAL_STEPS } from '@/constants/employer-registration';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckIcon,
  LoginIcon,
  RefreshIcon,
} from '@/components/landing/icons';
import { RegistrationProvider, useRegistration } from './registration-context';
import { BrandPanel } from './brand-panel';
import { WizardProgress } from './wizard-progress';
import { CompletenessMeter } from './completeness';
import { SuccessScreen } from './success-screen';
import { Button } from './form-controls';
import { StepAccount } from './steps/step-account';
import { StepOrganization } from './steps/step-organization';
import { StepLocation } from './steps/step-location';
import { StepContact } from './steps/step-contact';
import { StepHiring } from './steps/step-hiring';
import { StepVerification } from './steps/step-verification';

export default function EmployerRegistration() {
  return (
    <LanguageProvider>
      <RegistrationProvider>
        <RegistrationShell />
      </RegistrationProvider>
    </LanguageProvider>
  );
}

function RegistrationShell() {
  const { submitted } = useRegistration();
  const { isLoading, isError, refetch } = useOptions();

  if (submitted) return <SuccessScreen />;
  if (isLoading) return <StatusScreen variant="loading" />;
  if (isError) return <StatusScreen variant="error" onRetry={() => refetch()} />;

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[minmax(0,26rem)_1fr]">
      <BrandPanel />
      <div className="flex min-h-screen flex-col">
        <TopBar />
        <FormArea />
      </div>
    </div>
  );
}

function StatusScreen({
  variant,
  onRetry,
}: {
  variant: 'loading' | 'error';
  onRetry?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-hero-gradient px-4 text-center">
      <Logo />
      {variant === 'loading' ? (
        <>
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
          <p className="text-sm font-semibold text-ink-soft">
            {t('Loading the registration form…', 'रजिस्ट्रेशन फॉर्म लोड हो रहा है…')}
          </p>
        </>
      ) : (
        <>
          <p className="max-w-sm text-base font-semibold text-ink">
            {t(
              'We could not load the form. Please check your connection and try again.',
              'हम फॉर्म लोड नहीं कर सके। कृपया कनेक्शन जाँचें और फिर कोशिश करें।'
            )}
          </p>
          <Button variant="primary" onClick={onRetry}>
            <RefreshIcon className="h-5 w-5" />
            {t('Try again', 'फिर कोशिश करें')}
          </Button>
        </>
      )}
    </main>
  );
}

function TopBar() {
  const { t } = useLanguage();
  const { saveForLater, justSaved } = useRegistration();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-brand-100 bg-cream/90 px-4 py-3 backdrop-blur sm:px-6">
      <Link href="/" className="lg:invisible" aria-label={t('Udaan home', 'उड़ान होम')}>
        <Logo />
      </Link>
      <div className="flex items-center gap-2 sm:gap-3">
        {justSaved ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1.5 text-sm font-semibold text-brand-800">
            <CheckIcon className="h-4 w-4" />
            {t('Saved', 'सेव हो गया')}
          </span>
        ) : (
          <button
            type="button"
            onClick={saveForLater}
            className="hidden rounded-full px-3 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 sm:inline-block"
          >
            {t('Save & continue later', 'सेव करें और बाद में जारी रखें')}
          </button>
        )}
        <LanguageToggle />
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 px-3 py-2 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
        >
          <LoginIcon className="h-4 w-4" />
          {t('Login', 'लॉगिन')}
        </Link>
      </div>
    </header>
  );
}

const STEP_COMPONENTS = [
  StepAccount,
  StepOrganization,
  StepLocation,
  StepContact,
  StepHiring,
  StepVerification,
];

function FormArea() {
  const { t } = useLanguage();
  const { step, canProceed, goBack, goNext, validateAll, buildPayload, markSubmitted, saveForLater } =
    useRegistration();
  const createOrg = useCreateOrganization();
  const isLast = step === TOTAL_STEPS - 1;
  const StepComponent = STEP_COMPONENTS[step];

  const handleComplete = () => {
    if (!validateAll()) return;
    createOrg.mutate(buildPayload(), { onSuccess: () => markSubmitted() });
  };

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
      <p className="mb-4 text-sm font-semibold text-brand-700 lg:hidden">
        {t('Register your organization · Free to start', 'अपनी संस्था रजिस्टर करें · शुरू करना मुफ्त')}
      </p>

      <WizardProgress />

      <div className="mt-4 lg:hidden">
        <CompletenessMeter />
      </div>

      <div
        key={step}
        className="animate-step mt-6 rounded-3xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <StepComponent />
      </div>

      {!canProceed && (
        <p className="mt-3 text-center text-xs text-ink-soft">
          {t(
            'Please fill the required (*) fields to continue.',
            'जारी रखने के लिए ज़रूरी (*) जानकारी भरें।'
          )}
        </p>
      )}

      {createOrg.isError && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700">
          {(createOrg.error as Error).message ||
            t('Something went wrong. Please try again.', 'कुछ गलत हुआ। कृपया फिर कोशिश करें।')}
        </p>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <Button variant="outline" onClick={goBack} disabled={step === 0 || createOrg.isPending}>
          <ChevronLeftIcon className="h-5 w-5" />
          {t('Back', 'पीछे')}
        </Button>

        {isLast ? (
          <Button
            variant="accent"
            onClick={handleComplete}
            disabled={!canProceed || createOrg.isPending}
          >
            <CheckIcon className="h-5 w-5" />
            {createOrg.isPending
              ? t('Submitting…', 'सबमिट हो रहा है…')
              : t('Complete Registration', 'रजिस्ट्रेशन पूरा करें')}
          </Button>
        ) : (
          <Button variant="primary" onClick={goNext} disabled={!canProceed}>
            {t('Next', 'आगे')}
            <ChevronRightIcon className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Save link for small screens */}
      <button
        type="button"
        onClick={saveForLater}
        className="mt-6 block w-full text-center text-sm font-semibold text-brand-700 underline-offset-4 hover:underline sm:hidden"
      >
        {t('Save & continue later', 'सेव करें और बाद में जारी रखें')}
      </button>
    </main>
  );
}
