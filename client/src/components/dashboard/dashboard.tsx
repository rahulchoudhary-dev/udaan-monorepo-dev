'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { LanguageProvider, useLanguage } from '@/components/landing/language-context';
import { CtaLink } from '@/components/landing/ui';
import type { OrgProfile } from '@/services/auth.service';
import type { Job, JobStatus } from '@/services/jobs.service';
import { useJobs, useUpdateJobStatus } from '@/hooks/use-jobs';
import { useRequireOrg } from './use-require-org';
import { DashboardHeader, AuthLoading, Chips } from './dashboard-ui';
import type { IconComponent } from '@/constants/landing-content';
import {
  BriefcaseIcon,
  UsersIcon,
  MapPinIcon,
  RupeeIcon,
  PlusIcon,
  ClockIcon,
  ShieldCheckIcon,
  StoreIcon,
  CheckIcon,
  ChevronRightIcon,
  ArrowRightIcon,
  PhoneIcon,
} from '@/components/landing/icons';

export default function Dashboard() {
  return (
    <LanguageProvider>
      <DashboardInner />
    </LanguageProvider>
  );
}

function DashboardInner() {
  const { t } = useLanguage();
  const { data } = useRequireOrg();

  if (!data) {
    return <AuthLoading label={t('Loading your dashboard…', 'आपका डैशबोर्ड लोड हो रहा है…')} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <WelcomeHeader data={data} />
        <StatsRow data={data} />
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <PostJobCard className="lg:col-span-2" />
          <ProfileSummaryCard data={data} />
        </div>
        <JobsSection />
      </main>
    </div>
  );
}

function WelcomeHeader({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  return (
    <div className="rounded-3xl bg-brand-gradient p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-brand-100">{t('Welcome back', 'वापसी पर स्वागत है')}</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{data.name}</h1>
          {data.category && <p className="mt-1 text-brand-100">{t(data.category.en, data.category.hi)}</p>}
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
            data.verified ? 'bg-white/20 text-white' : 'bg-saffron-500 text-white'
          }`}
        >
          {data.verified ? <ShieldCheckIcon className="h-5 w-5" /> : <ClockIcon className="h-5 w-5" />}
          {data.verified ? t('Verified Employer', 'सत्यापित नियोक्ता') : t('Verification pending', 'सत्यापन बाकी')}
        </span>
      </div>
    </div>
  );
}

function StatsRow({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  const { data: jobs = [] } = useJobs();
  const openJobs = jobs.filter((j) => j.status === 'open').length;
  const applicants = jobs.reduce((sum, j) => sum + j.applicantsCount, 0);

  const stats: { Icon: IconComponent; label: string; value: string }[] = [
    { Icon: BriefcaseIcon, label: t('Open jobs', 'खुली नौकरियाँ'), value: String(openJobs) },
    { Icon: PlusIcon, label: t('Total jobs', 'कुल नौकरियाँ'), value: String(jobs.length) },
    { Icon: UsersIcon, label: t('Applicants', 'आवेदक'), value: String(applicants) },
    { Icon: MapPinIcon, label: t('Locations', 'स्थान'), value: String(data.locations.length) },
  ];
  return (
    <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <s.Icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xl font-extrabold text-ink">{s.value}</p>
            <p className="text-xs font-semibold text-ink-soft">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PostJobCard({ className = '' }: { className?: string }) {
  const { t } = useLanguage();
  const benefits = [
    t('Free to post', 'पोस्ट करना मुफ्त'),
    t('Reach nearby workers', 'पास के कामगारों तक'),
    t('Live in minutes', 'मिनटों में लाइव'),
  ];
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-cta-gradient p-6 text-white shadow-lg sm:p-8 ${className}`}>
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-saffron-500/20 blur-2xl" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
            <BriefcaseIcon className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-xl font-extrabold sm:text-2xl">
            {t('Ready to hire? Post a job', 'भर्ती के लिए तैयार? नौकरी पोस्ट करें')}
          </h2>
          <p className="mt-1 max-w-md text-sm text-brand-100">
            {t(
              'Describe the role in your language and reach verified workers near you.',
              'अपनी भाषा में काम बताएं और पास के भरोसेमंद कामगारों तक पहुँचें।'
            )}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {benefits.map((b) => (
              <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <CheckIcon className="h-3.5 w-3.5" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <CtaLink href="/dashboard/jobs/new" variant="light" className="shrink-0">
          <PlusIcon className="h-5 w-5" />
          {t('Post a job', 'नौकरी पोस्ट करें')}
        </CtaLink>
      </div>
    </div>
  );
}

function ProfileSummaryCard({ data }: { data: OrgProfile }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col rounded-3xl border border-brand-100 bg-white p-6 shadow-sm">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        <StoreIcon className="h-6 w-6" />
      </span>
      <h2 className="mt-3 text-base font-extrabold text-ink">{t('Organization profile', 'संस्था प्रोफाइल')}</h2>
      <p className="mt-1 text-sm text-ink-soft">
        {data.category ? t(data.category.en, data.category.hi) : t('Your details', 'आपका विवरण')}
        {' · '}
        {data.locations.length} {t('location(s)', 'स्थान')}
      </p>
      <span
        className={`mt-3 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
          data.verified ? 'bg-brand-100 text-brand-800' : 'bg-saffron-100 text-saffron-700'
        }`}
      >
        {data.verified ? <ShieldCheckIcon className="h-4 w-4" /> : <ClockIcon className="h-4 w-4" />}
        {data.verified ? t('Verified', 'सत्यापित') : t('Pending', 'बाकी')}
      </span>
      <Link
        href="/dashboard/profile"
        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700 hover:underline"
      >
        {t('View full profile', 'पूरी प्रोफाइल देखें')}
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------- jobs list */

const STATUS_STYLES: Record<string, { chip: string; dot: string }> = {
  open: { chip: 'bg-brand-100 text-brand-800', dot: 'bg-brand-500' },
  paused: { chip: 'bg-saffron-100 text-saffron-700', dot: 'bg-saffron-500' },
  closed: { chip: 'bg-ink/10 text-ink-soft', dot: 'bg-ink-soft' },
  filled: { chip: 'bg-brand-600 text-white', dot: 'bg-white' },
  draft: { chip: 'bg-ink/10 text-ink-soft', dot: 'bg-ink-soft' },
};

function JobStatusPill({ status, label }: { status: string; label: string }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES.draft;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${s.chip}`}>
      <span className={`h-2 w-2 rounded-full ${s.dot}`} />
      {label}
    </span>
  );
}

function DetailChip({ Icon, children }: { Icon?: IconComponent; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800">
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
}

function JobsSection() {
  const { t } = useLanguage();
  const { data: jobs, isLoading } = useJobs();

  return (
    <section className="mt-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 text-lg font-extrabold text-ink">
          <BriefcaseIcon className="h-5 w-5 text-brand-700" />
          {t('Your jobs', 'आपकी नौकरियाँ')}
          {jobs && (
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-sm font-bold text-brand-800">
              {jobs.length}
            </span>
          )}
        </h2>
        <Link href="/dashboard/jobs/new" className="text-sm font-semibold text-brand-700 hover:underline">
          + {t('New job', 'नई नौकरी')}
        </Link>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-brand-100 bg-white p-6 text-center text-sm text-ink-soft">
          {t('Loading jobs…', 'नौकरियाँ लोड हो रही हैं…')}
        </div>
      ) : !jobs || jobs.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-brand-200 bg-white p-8 text-center">
          <p className="text-sm text-ink-soft">
            {t('You have not posted any jobs yet.', 'आपने अभी तक कोई नौकरी पोस्ट नहीं की है।')}
          </p>
          <CtaLink href="/dashboard/jobs/new" variant="primary" className="mt-4">
            <PlusIcon className="h-5 w-5" />
            {t('Post your first job', 'अपनी पहली नौकरी पोस्ट करें')}
          </CtaLink>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {jobs.map((job) => (
            <JobRow key={job.id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
}

function JobRow({ job }: { job: Job }) {
  const { t } = useLanguage();
  const updateStatus = useUpdateJobStatus();
  const [expanded, setExpanded] = useState(false);

  const statusLabels: Record<JobStatus, string> = {
    open: t('Open', 'खुला'),
    paused: t('Paused', 'रुका हुआ'),
    closed: t('Closed', 'बंद'),
    filled: t('Filled', 'भरा गया'),
    draft: t('Draft', 'ड्राफ्ट'),
  };
  const setStatus = (status: JobStatus) => updateStatus.mutate({ id: job.id, status });
  const salary =
    job.salary.min && job.salary.max ? `₹${job.salary.min}–${job.salary.max}` : t('Not disclosed', 'नहीं बताया');
  const periodLabel: Record<string, string> = {
    monthly: t('/mo', '/माह'),
    daily: t('/day', '/दिन'),
    hourly: t('/hr', '/घंटा'),
  };

  return (
    <article className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-ink">{job.title}</h3>
            <JobStatusPill status={job.status} label={statusLabels[job.status]} />
          </div>
          {/* Detail chips */}
          <div className="mt-2 flex flex-wrap gap-1.5">
            {job.role && <DetailChip Icon={BriefcaseIcon}>{t(job.role.en, job.role.hi)}</DetailChip>}
            {job.employmentType && <DetailChip>{t(job.employmentType.en, job.employmentType.hi)}</DetailChip>}
            {job.shiftPattern && <DetailChip>{t(job.shiftPattern.en, job.shiftPattern.hi)}</DetailChip>}
            {job.experience && <DetailChip>{job.experience}</DetailChip>}
            {job.location?.city && <DetailChip Icon={MapPinIcon}>{job.location.city}</DetailChip>}
          </div>
        </div>
        <div className="text-right">
          <p className="inline-flex items-center gap-1 text-sm font-bold text-brand-700">
            <RupeeIcon className="h-4 w-4" />
            {salary}
            {job.salary.min && job.salary.max && (
              <span className="text-xs font-medium text-ink-soft">{periodLabel[job.salary.period] ?? ''}</span>
            )}
          </p>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-soft">
        <span>{t('Openings', 'पद')}: <strong className="text-ink">{job.openings}</strong></span>
        <span>{t('Applicants', 'आवेदक')}: <strong className="text-ink">{job.applicantsCount}</strong></span>
        <span>{t('Views', 'व्यूज़')}: <strong className="text-ink">{job.views}</strong></span>
        <span>{t('Posted', 'पोस्ट किया')}: <strong className="text-ink">{new Date(job.postedAt).toLocaleDateString()}</strong></span>
      </div>

      {/* View details toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
      >
        {expanded ? t('Hide details', 'विवरण छिपाएं') : t('View details', 'विवरण देखें')}
        <ChevronRightIcon className={`h-4 w-4 transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </button>

      {/* Details panel */}
      {expanded && (
        <div className="mt-3 flex flex-col gap-4 rounded-2xl bg-brand-50/40 p-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">{t('Description', 'विवरण')}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink">{job.description}</p>
          </div>
          {job.responsibilities && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">{t('Responsibilities', 'ज़िम्मेदारियाँ')}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink">{job.responsibilities}</p>
            </div>
          )}
          {job.perks.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-soft">{t('Perks', 'सुविधाएँ')}</p>
              <Chips items={job.perks} withIcon />
            </div>
          )}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
            <DetailRow label={t('Gender', 'लिंग')} value={job.genderPreference} />
            {(job.ageRange.min || job.ageRange.max) && (
              <DetailRow
                label={t('Age', 'आयु')}
                value={`${job.ageRange.min ?? '—'}–${job.ageRange.max ?? '—'}`}
              />
            )}
            {job.education && <DetailRow label={t('Education', 'शिक्षा')} value={job.education} />}
            {job.location && (
              <DetailRow
                label={t('Location', 'स्थान')}
                value={[job.location.city, job.location.district, job.location.state].filter(Boolean).join(', ')}
              />
            )}
            {job.contactNumber && (
              <DetailRow label={t('Contact', 'संपर्क')} value={job.contactNumber} icon={PhoneIcon} />
            )}
          </div>
        </div>
      )}

      {/* Status management */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-brand-50 pt-3">
        <span className="text-xs font-semibold text-ink-soft">{t('Manage:', 'प्रबंधन:')}</span>
        {job.status !== 'open' && (
          <StatusButton onClick={() => setStatus('open')} disabled={updateStatus.isPending}>
            {t('Reopen', 'फिर खोलें')}
          </StatusButton>
        )}
        {job.status === 'open' && (
          <StatusButton onClick={() => setStatus('paused')} disabled={updateStatus.isPending}>
            {t('Pause', 'रोकें')}
          </StatusButton>
        )}
        {job.status !== 'filled' && (
          <StatusButton onClick={() => setStatus('filled')} disabled={updateStatus.isPending}>
            {t('Mark filled', 'भरा हुआ चिह्नित करें')}
          </StatusButton>
        )}
        {job.status !== 'closed' && (
          <StatusButton onClick={() => setStatus('closed')} disabled={updateStatus.isPending} danger>
            {t('Close', 'बंद करें')}
          </StatusButton>
        )}
      </div>
    </article>
  );
}

function DetailRow({ label, value, icon: Icon }: { label: string; value: string; icon?: IconComponent }) {
  return (
    <div>
      <p className="text-xs font-semibold text-ink-soft">{label}</p>
      <p className="inline-flex items-center gap-1 font-semibold capitalize text-ink">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {value}
      </p>
    </div>
  );
}

function StatusButton({
  children,
  onClick,
  disabled,
  danger,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`min-h-9 rounded-full px-3 py-1 text-xs font-semibold ring-1 transition disabled:opacity-50 ${
        danger ? 'text-red-700 ring-red-200 hover:bg-red-50' : 'text-brand-800 ring-brand-200 hover:bg-brand-50'
      }`}
    >
      {children}
    </button>
  );
}
