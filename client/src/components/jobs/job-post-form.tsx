'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { LanguageProvider, useLanguage } from '@/components/landing/language-context';
import { Logo } from '@/components/landing/logo';
import { LanguageToggle } from '@/components/language-toggle';
import {
  TextInput,
  TextArea,
  SelectField,
  ChipGroup,
  Button,
} from '@/components/register/form-controls';
import { useOptions } from '@/hooks/use-options';
import { useMe } from '@/hooks/use-auth';
import { useCreateJob } from '@/hooks/use-jobs';
import { getToken } from '@/lib/auth';
import { ChevronLeftIcon, BriefcaseIcon, RupeeIcon } from '@/components/landing/icons';
import type { CreateJobPayload } from '@/services/jobs.service';

type Values = {
  title: string;
  role: string;
  employmentType: string;
  shiftPattern: string;
  locationId: string;
  description: string;
  responsibilities: string;
  openings: string;
  salaryMin: string;
  salaryMax: string;
  salaryPeriod: string;
  experience: string;
  education: string;
  genderPreference: string;
  minAge: string;
  maxAge: string;
  contactNumber: string;
  perks: string[];
};

const initialValues: Values = {
  title: '',
  role: '',
  employmentType: '',
  shiftPattern: '',
  locationId: '',
  description: '',
  responsibilities: '',
  openings: '1',
  salaryMin: '',
  salaryMax: '',
  salaryPeriod: 'monthly',
  experience: '',
  education: '',
  genderPreference: 'any',
  minAge: '',
  maxAge: '',
  contactNumber: '',
  perks: [],
};

const emptyToNull = (value: unknown, original: unknown) => (original === '' ? null : value);

export default function JobPostForm() {
  return (
    <LanguageProvider>
      <JobPostInner />
    </LanguageProvider>
  );
}

function JobPostInner() {
  const { t } = useLanguage();
  const router = useRouter();
  const { data: options } = useOptions();
  const { data: me } = useMe();
  const createJob = useCreateJob();

  useEffect(() => {
    if (!getToken()) router.replace('/login');
  }, [router]);

  const schema = useMemo(
    () =>
      Yup.object({
        title: Yup.string()
          .trim()
          .min(3, t('Title is too short', 'शीर्षक बहुत छोटा है'))
          .required(t('Job title is required', 'नौकरी का शीर्षक ज़रूरी है')),
        description: Yup.string()
          .trim()
          .min(10, t('Please add a little more detail', 'कृपया थोड़ा और विवरण जोड़ें'))
          .required(t('Description is required', 'विवरण ज़रूरी है')),
        openings: Yup.number()
          .transform(emptyToNull)
          .typeError(t('Enter a number', 'संख्या दर्ज करें'))
          .integer()
          .min(1, t('At least 1 opening', 'कम से कम 1 पद'))
          .required(t('Enter number of openings', 'पदों की संख्या दर्ज करें')),
        salaryMin: Yup.number()
          .transform(emptyToNull)
          .nullable()
          .typeError(t('Enter a number', 'संख्या दर्ज करें'))
          .min(0, t('Cannot be negative', 'ऋणात्मक नहीं हो सकता')),
        salaryMax: Yup.number()
          .transform(emptyToNull)
          .nullable()
          .typeError(t('Enter a number', 'संख्या दर्ज करें'))
          .test(
            'gte-min',
            t('Maximum must be greater than minimum', 'अधिकतम, न्यूनतम से बड़ा होना चाहिए'),
            function (value) {
              const min = this.parent.salaryMin;
              return value == null || min == null || value >= min;
            }
          ),
        minAge: Yup.number()
          .transform(emptyToNull)
          .nullable()
          .typeError(t('Enter a number', 'संख्या दर्ज करें'))
          .min(14, t('Minimum age is 14', 'न्यूनतम आयु 14')),
        maxAge: Yup.number()
          .transform(emptyToNull)
          .nullable()
          .typeError(t('Enter a number', 'संख्या दर्ज करें'))
          .test(
            'gte-min-age',
            t('Maximum age must be greater than minimum', 'अधिकतम आयु, न्यूनतम से बड़ी होनी चाहिए'),
            function (value) {
              const min = this.parent.minAge;
              return value == null || min == null || value >= min;
            }
          ),
        contactNumber: Yup.string().matches(/^[6-9]\d{9}$/, {
          message: t('Enter a valid 10-digit number', 'मान्य 10 अंकों का नंबर दर्ज करें'),
          excludeEmptyString: true,
        }),
      }),
    [t]
  );

  const formik = useFormik<Values>({
    initialValues,
    validationSchema: schema,
    onSubmit: (values) => {
      const payload: CreateJobPayload = {
        title: values.title.trim(),
        role: values.role || null,
        employmentType: values.employmentType || null,
        shiftPattern: values.shiftPattern || null,
        locationId: values.locationId ? Number(values.locationId) : null,
        description: values.description.trim(),
        responsibilities: values.responsibilities.trim() || null,
        openings: Number(values.openings) || 1,
        salaryMin: values.salaryMin ? Number(values.salaryMin) : null,
        salaryMax: values.salaryMax ? Number(values.salaryMax) : null,
        salaryPeriod: values.salaryPeriod,
        experience: values.experience || null,
        education: values.education.trim() || null,
        genderPreference: values.genderPreference,
        minAge: values.minAge ? Number(values.minAge) : null,
        maxAge: values.maxAge ? Number(values.maxAge) : null,
        contactNumber: values.contactNumber || null,
        perks: values.perks,
      };
      createJob.mutate(payload, { onSuccess: () => router.push('/dashboard') });
    },
  });

  const err = (field: keyof Values): string | undefined =>
    formik.touched[field] && formik.errors[field] ? String(formik.errors[field]) : undefined;

  const opt = (list: { value: string; label: { en: string; hi: string } }[] = []) =>
    list.map((o) => ({ value: o.value, label: t(o.label.en, o.label.hi) }));

  const locationOptions = (me?.locations ?? []).map((l) => ({
    value: String(l.id),
    label: [l.city, l.district, l.state].filter(Boolean).join(', ') || l.address,
  }));

  const experienceOptions = [
    { value: 'Fresher', label: t('Fresher', 'फ्रेशर') },
    { value: '<1 year', label: t('Less than 1 year', '1 साल से कम') },
    { value: '1-3 years', label: t('1–3 years', '1–3 साल') },
    { value: '3+ years', label: t('3+ years', '3+ साल') },
  ];
  const periodOptions = [
    { value: 'monthly', label: t('Per month', 'प्रति माह') },
    { value: 'daily', label: t('Per day', 'प्रति दिन') },
    { value: 'hourly', label: t('Per hour', 'प्रति घंटा') },
  ];
  const genderOptions = [
    { value: 'any', label: t('Any', 'कोई भी') },
    { value: 'male', label: t('Male', 'पुरुष') },
    { value: 'female', label: t('Female', 'महिला') },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="sticky top-0 z-30 border-b border-brand-100 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-brand-600"
          >
            <ChevronLeftIcon className="h-5 w-5" />
            {t('Dashboard', 'डैशबोर्ड')}
          </Link>
          <Logo />
          <LanguageToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <h1 className="inline-flex items-center gap-2 text-2xl font-extrabold text-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white">
              <BriefcaseIcon className="h-5 w-5" />
            </span>
            {t('Post a job', 'नौकरी पोस्ट करें')}
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            {t(
              'Fill the details below. Only the title and description are required.',
              'नीचे विवरण भरें। सिर्फ शीर्षक और विवरण ज़रूरी है।'
            )}
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
          <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col gap-4">
              <TextInput
                id="title"
                name="title"
                required
                icon={BriefcaseIcon}
                label={t('Job title', 'नौकरी का शीर्षक')}
                placeholder={t('e.g. Helper needed for cloth shop', 'जैसे कपड़े की दुकान के लिए हेल्पर')}
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('title')}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  id="role"
                  label={t('Role', 'पद')}
                  placeholder={t('Select role', 'पद चुनें')}
                  value={formik.values.role}
                  onChange={(v) => formik.setFieldValue('role', v)}
                  options={opt(options?.hiringRoles)}
                />
                <SelectField
                  id="employmentType"
                  label={t('Employment type', 'रोज़गार का प्रकार')}
                  placeholder={t('Select type', 'प्रकार चुनें')}
                  value={formik.values.employmentType}
                  onChange={(v) => formik.setFieldValue('employmentType', v)}
                  options={opt(options?.employmentTypes)}
                />
                <SelectField
                  id="shiftPattern"
                  label={t('Shift', 'शिफ्ट')}
                  placeholder={t('Select shift', 'शिफ्ट चुनें')}
                  value={formik.values.shiftPattern}
                  onChange={(v) => formik.setFieldValue('shiftPattern', v)}
                  options={opt(options?.shiftPatterns)}
                />
                <SelectField
                  id="locationId"
                  label={t('Location', 'स्थान')}
                  placeholder={
                    locationOptions.length ? t('Select location', 'स्थान चुनें') : t('No saved locations', 'कोई स्थान सहेजा नहीं')
                  }
                  value={formik.values.locationId}
                  onChange={(v) => formik.setFieldValue('locationId', v)}
                  options={locationOptions}
                  disabled={locationOptions.length === 0}
                />
              </div>

              <TextArea
                id="description"
                name="description"
                required
                label={t('Job description', 'नौकरी का विवरण')}
                placeholder={t('Describe the work, timings and what you expect.', 'काम, समय और अपेक्षाएँ बताएं।')}
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('description')}
              />
              <TextArea
                id="responsibilities"
                name="responsibilities"
                label={t('Responsibilities (optional)', 'ज़िम्मेदारियाँ (वैकल्पिक)')}
                placeholder={t('Day-to-day duties…', 'रोज़ के काम…')}
                value={formik.values.responsibilities}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
          </div>

          {/* Pay & requirements */}
          <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-4 text-base font-extrabold text-ink">
              {t('Pay & requirements', 'वेतन और ज़रूरतें')}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <TextInput
                id="openings"
                name="openings"
                inputMode="numeric"
                required
                label={t('Openings', 'पद')}
                value={formik.values.openings}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('openings')}
              />
              <TextInput
                id="salaryMin"
                name="salaryMin"
                inputMode="numeric"
                icon={RupeeIcon}
                label={t('Salary min', 'न्यूनतम वेतन')}
                placeholder="8000"
                value={formik.values.salaryMin}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('salaryMin')}
              />
              <TextInput
                id="salaryMax"
                name="salaryMax"
                inputMode="numeric"
                icon={RupeeIcon}
                label={t('Salary max', 'अधिकतम वेतन')}
                placeholder="15000"
                value={formik.values.salaryMax}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('salaryMax')}
              />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <SelectField
                id="salaryPeriod"
                label={t('Salary period', 'वेतन अवधि')}
                placeholder={t('Select', 'चुनें')}
                value={formik.values.salaryPeriod}
                onChange={(v) => formik.setFieldValue('salaryPeriod', v)}
                options={periodOptions}
              />
              <SelectField
                id="experience"
                label={t('Experience', 'अनुभव')}
                placeholder={t('Any', 'कोई भी')}
                value={formik.values.experience}
                onChange={(v) => formik.setFieldValue('experience', v)}
                options={experienceOptions}
              />
              <SelectField
                id="genderPreference"
                label={t('Gender preference', 'लिंग प्राथमिकता')}
                placeholder={t('Any', 'कोई भी')}
                value={formik.values.genderPreference}
                onChange={(v) => formik.setFieldValue('genderPreference', v)}
                options={genderOptions}
              />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <TextInput
                id="minAge"
                name="minAge"
                inputMode="numeric"
                label={t('Min age (optional)', 'न्यूनतम आयु (वैकल्पिक)')}
                value={formik.values.minAge}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('minAge')}
              />
              <TextInput
                id="maxAge"
                name="maxAge"
                inputMode="numeric"
                label={t('Max age (optional)', 'अधिकतम आयु (वैकल्पिक)')}
                value={formik.values.maxAge}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('maxAge')}
              />
              <TextInput
                id="education"
                name="education"
                label={t('Education (optional)', 'शिक्षा (वैकल्पिक)')}
                placeholder={t('e.g. 8th pass', 'जैसे 8वीं पास')}
                value={formik.values.education}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            <div className="mt-4">
              <TextInput
                id="contactNumber"
                name="contactNumber"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                label={t('Contact number for this job (optional)', 'इस नौकरी के लिए संपर्क नंबर (वैकल्पिक)')}
                placeholder={me?.mobile ?? '9876543210'}
                value={formik.values.contactNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={err('contactNumber')}
              />
            </div>
          </div>

          {/* Perks */}
          <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7">
            <ChipGroup
              legend={t('Perks offered with this job', 'इस नौकरी के साथ मिलने वाली सुविधाएँ')}
              options={opt(options?.perks)}
              selected={formik.values.perks}
              onToggle={(v) =>
                formik.setFieldValue(
                  'perks',
                  formik.values.perks.includes(v)
                    ? formik.values.perks.filter((p) => p !== v)
                    : [...formik.values.perks, v]
                )
              }
            />
          </div>

          {createJob.isError && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {(createJob.error as Error).message}
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            <Link
              href="/dashboard"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-brand-700 px-6 text-base font-semibold text-brand-800 transition hover:bg-brand-50"
            >
              {t('Cancel', 'रद्द करें')}
            </Link>
            <Button type="submit" variant="accent" disabled={createJob.isPending}>
              <BriefcaseIcon className="h-5 w-5" />
              {createJob.isPending ? t('Posting…', 'पोस्ट हो रहा है…') : t('Post job', 'नौकरी पोस्ट करें')}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
