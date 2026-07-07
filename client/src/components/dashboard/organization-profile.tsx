'use client';

import { LanguageProvider, useLanguage } from '@/components/landing/language-context';
import type { OrgProfile } from '@/services/auth.service';
import { useRequireOrg } from './use-require-org';
import { DashboardHeader, AuthLoading, Card, Row, Chips } from './dashboard-ui';
import {
  StoreIcon,
  UsersIcon,
  BriefcaseIcon,
  GiftIcon,
  MapPinIcon,
  AwardIcon,
  ShieldCheckIcon,
  ClockIcon,
  CheckIcon,
} from '@/components/landing/icons';

export default function OrganizationProfile() {
  return (
    <LanguageProvider>
      <ProfileInner />
    </LanguageProvider>
  );
}

function ProfileInner() {
  const { t } = useLanguage();
  const { data } = useRequireOrg();

  if (!data) {
    return <AuthLoading label={t('Loading your profile…', 'आपकी प्रोफाइल लोड हो रही है…')} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <ProfileHero data={data} />
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <OrganizationCard data={data} />
          <ContactCard data={data} />
          <HiringCard data={data} />
          <PerksCard data={data} />
          <LocationsCard data={data} />
          <VerificationCard data={data} />
        </div>
      </main>
    </div>
  );
}

function ProfileHero({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  const initials = data.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="flex flex-col items-start gap-5 rounded-3xl bg-brand-gradient p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl font-extrabold">
        {initials}
      </span>
      <div className="flex-1">
        <h1 className="text-2xl font-extrabold sm:text-3xl">{data.name}</h1>
        <p className="mt-1 text-brand-100">
          {data.category ? t(data.category.en, data.category.hi) : t('Organization', 'संस्था')}
          {data.size ? ` · ${t(data.size.en, data.size.hi)}` : ''}
        </p>
        <p className="mt-1 text-sm text-brand-100">
          {t('Mobile', 'मोबाइल')}: {data.mobile}
        </p>
      </div>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
          data.verified ? 'bg-white/20 text-white' : 'bg-saffron-500 text-white'
        }`}
      >
        {data.verified ? <ShieldCheckIcon className="h-5 w-5" /> : <ClockIcon className="h-5 w-5" />}
        {data.verified
          ? t('Verified Employer', 'सत्यापित नियोक्ता')
          : t('Verification pending', 'सत्यापन बाकी')}
      </span>
    </div>
  );
}

function OrganizationCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  return (
    <Card title={t('Organization', 'संस्था')} Icon={StoreIcon}>
      <Row label={t('Category', 'श्रेणी')} value={data.category ? t(data.category.en, data.category.hi) : null} />
      <Row label={t('Size', 'आकार')} value={data.size ? t(data.size.en, data.size.hi) : null} />
      <Row label={t('Year established', 'स्थापना वर्ष')} value={data.yearEstablished} />
      <Row label={t('Website', 'वेबसाइट')} value={data.website} />
      {data.about && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{data.about}</p>}
    </Card>
  );
}

function ContactCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  return (
    <Card title={t('Contact person', 'संपर्क व्यक्ति')} Icon={UsersIcon}>
      <Row label={t('Name', 'नाम')} value={data.contact.name} />
      <Row label={t('Designation', 'पद')} value={data.designation ? t(data.designation.en, data.designation.hi) : null} />
      <Row label={t('Phone', 'फोन')} value={data.contact.number || data.mobile} />
      <Row label={t('Email', 'ईमेल')} value={data.contact.email || data.email} />
      <Row
        label={t('Preferred contact', 'पसंदीदा संपर्क')}
        value={data.preferredContactMethod ? t(data.preferredContactMethod.en, data.preferredContactMethod.hi) : null}
      />
      <Row label={t('Timings', 'समय')} value={data.contact.timings} />
    </Card>
  );
}

function HiringCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  const salary =
    data.hiring.salaryMin && data.hiring.salaryMax
      ? `₹${data.hiring.salaryMin}–${data.hiring.salaryMax}`
      : t('Not set', 'तय नहीं');
  return (
    <Card title={t('Hiring preferences', 'भर्ती प्राथमिकताएँ')} Icon={BriefcaseIcon}>
      <p className="mb-2 text-sm font-semibold text-ink">{t('Roles', 'पद')}</p>
      <Chips items={data.hiring.roles} />
      <p className="mb-2 mt-4 text-sm font-semibold text-ink">{t('Employment types', 'रोज़गार के प्रकार')}</p>
      <Chips items={data.hiring.employmentTypes} />
      <p className="mb-2 mt-4 text-sm font-semibold text-ink">{t('Shifts', 'शिफ्ट')}</p>
      <Chips items={data.hiring.shiftPatterns} />
      <p className="mt-4 text-sm text-ink-soft">
        {t('Typical salary', 'सामान्य वेतन')}: <span className="font-semibold text-ink">{salary}</span>
      </p>
    </Card>
  );
}

function PerksCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  return (
    <Card title={t('Perks & benefits', 'सुविधाएँ और लाभ')} Icon={GiftIcon}>
      <Chips items={data.hiring.perks} withIcon />
      {data.hiring.otherPerks && (
        <p className="mt-3 text-sm text-ink-soft">
          {t('Other:', 'अन्य:')} {data.hiring.otherPerks}
        </p>
      )}
    </Card>
  );
}

function LocationsCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  return (
    <Card title={t('Locations', 'स्थान')} Icon={MapPinIcon}>
      <div className="flex flex-col gap-3">
        {data.locations.map((loc) => (
          <div key={loc.id} className="rounded-2xl border border-brand-100 bg-brand-50/40 p-3">
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-brand-700" />
              <span className="text-sm font-bold text-ink">
                {[loc.city, loc.district, loc.state].filter(Boolean).join(', ') || t('Location', 'स्थान')}
              </span>
              {loc.isPrimary && (
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-800">
                  {t('Main', 'मुख्य')}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              {loc.address}
              {loc.pincode ? ` — ${loc.pincode}` : ''}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function VerificationCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  const v = data.verification;
  const item = (label: string, present: boolean, value?: string | null) => (
    <div className="flex items-center justify-between gap-3 border-b border-brand-50 py-2 last:border-0">
      <span className="text-sm text-ink-soft">{label}</span>
      {present ? (
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          <CheckIcon className="h-4 w-4" /> {value || t('Added', 'जोड़ा गया')}
        </span>
      ) : (
        <span className="text-sm text-ink-soft/70">{t('Not added', 'नहीं जोड़ा')}</span>
      )}
    </div>
  );
  return (
    <Card title={t('Verification', 'सत्यापन')} Icon={AwardIcon}>
      {item(t('Legal entity', 'कानूनी इकाई'), Boolean(data.legalEntityType), data.legalEntityType ? t(data.legalEntityType.en, data.legalEntityType.hi) : null)}
      {item('GSTIN', Boolean(v.gstin), v.gstin)}
      {item('Udyam / MSME', Boolean(v.udyam), v.udyam)}
      {item('PAN', Boolean(v.pan), v.pan)}
      {item(t('License', 'लाइसेंस'), Boolean(v.licenseNumber), v.licenseNumber)}
      {item(t('ID proof', 'आईडी प्रूफ'), v.hasIdProof)}
    </Card>
  );
}
