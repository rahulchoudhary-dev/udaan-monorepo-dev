'use client';

import { siteConfig } from '@/constants/site';
import { useLanguage, DualText } from './language-context';
import { Reveal } from './reveal';
import { Wordmark } from './logo';
import { CtaLink } from './ui';
import {
  MicIcon,
  MapPinIcon,
  ShieldCheckIcon,
  PhoneIcon,
  CheckIcon,
  UserPlusIcon,
  LoginIcon,
} from './icons';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden bg-hero-gradient">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <Reveal>
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-semibold text-brand-800 ring-1 ring-brand-100">
              <MapPinIcon className="h-4 w-4 text-saffron-500" />
              {t('Local jobs, near your home', 'आपके घर के पास की नौकरियाँ')}
            </span>

            <DualText
              as="h1"
              en="Find work near home. Find staff nearby."
              hi="घर के पास काम पाएं। पास में स्टाफ ढूंढें।"
              className="mt-5"
              primaryClassName="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
              secondaryClassName="mt-2 text-xl font-semibold text-brand-700 sm:text-2xl"
            />

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              {t(
                `${siteConfig.name} connects local shops and workers in your town. Post a job just by speaking — workers find verified jobs nearby and apply with one tap or a call.`,
                `${siteConfig.nameHi} आपके शहर की दुकानों और कामगारों को जोड़ता है। बस बोलकर नौकरी पोस्ट करें — कामगार पास की भरोसेमंद नौकरियाँ पाएं और एक टैप या कॉल से अप्लाई करें।`
              )}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <CtaLink href="/register" variant="accent" className="w-full sm:w-auto">
                <UserPlusIcon className="h-5 w-5" />
                {t('Register Free', 'मुफ्त रजिस्टर करें')}
              </CtaLink>
              <CtaLink href="/login" variant="outline" className="w-full sm:w-auto">
                <LoginIcon className="h-5 w-5" />
                {t('Login', 'लॉगिन')}
              </CtaLink>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-ink-soft">
              {[
                t('Free for workers', 'कामगारों के लिए मुफ्त'),
                t('Verified employers', 'सत्यापित नियोक्ता'),
                t('Your language', 'आपकी भाषा'),
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Visual */}
        <Reveal delay={120} className="flex justify-center lg:justify-end">
          <PhoneMockup />
        </Reveal>
      </div>
    </section>
  );
}

/** A stylised in-app preview shown inside a phone frame. */
function PhoneMockup() {
  const { t } = useLanguage();

  return (
    <div
      className="relative"
      role="img"
      aria-label={t(
        `Preview of the ${siteConfig.name} app showing nearby verified jobs and a voice posting button`,
        `${siteConfig.nameHi} ऐप का नमूना जिसमें पास की सत्यापित नौकरियाँ और बोलकर पोस्ट करने का बटन है`
      )}
    >
      {/* Soft glow behind the phone */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-200/40 blur-2xl" />

      {/* Floating chips (decorative, hidden on the smallest screens) */}
      <div className="absolute -left-4 top-16 z-20 hidden animate-none rounded-2xl bg-white px-3 py-2 shadow-xl ring-1 ring-black/5 sm:flex sm:items-center sm:gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700">
          <ShieldCheckIcon className="h-5 w-5" />
        </span>
        <span className="text-xs font-bold text-ink">
          {t('Verified shop', 'सत्यापित दुकान')}
        </span>
      </div>
      <div className="absolute -right-3 top-40 z-20 hidden rounded-2xl bg-white px-3 py-2 shadow-xl ring-1 ring-black/5 sm:flex sm:items-center sm:gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron-100 text-saffron-600">
          <MicIcon className="h-5 w-5" />
        </span>
        <span className="text-xs font-bold text-ink">
          {t('Hindi voice', 'हिंदी आवाज़')}
        </span>
      </div>

      {/* Phone frame */}
      <div className="relative w-[264px] rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl sm:w-[300px]">
        <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-ink" />
        <div className="overflow-hidden rounded-4xl bg-cream">
          {/* App top bar */}
          <div className="bg-brand-gradient px-4 pb-4 pt-7 text-white">
            <div className="flex items-center justify-between">
              <Wordmark
                className="text-lg font-extrabold text-white"
                accentClassName="text-saffron-300"
              />
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold">
                <MapPinIcon className="h-3.5 w-3.5" />
                {t('Indore', 'इंदौर')}
              </span>
            </div>
            {/* Voice CTA */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lg">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-500 text-white">
                <MicIcon className="h-6 w-6" />
              </span>
              <span className="text-sm font-bold leading-tight text-ink">
                {t('Post a job by voice', 'बोलकर नौकरी पोस्ट करें')}
              </span>
            </div>
          </div>

          {/* Jobs list */}
          <div className="px-4 py-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-soft">
              {t('Jobs near you', 'पास की नौकरियाँ')}
            </p>
            <div className="flex flex-col gap-3">
              <JobCard
                title={t('Helper needed', 'हेल्पर चाहिए')}
                shop={t('Sharma Cloth Store', 'शर्मा क्लॉथ स्टोर')}
                distance="0.5 km"
                pay={t('₹9,000/mo', '₹9,000/माह')}
                verified
              />
              <JobCard
                title={t('Counter / Billing', 'काउंटर / बिलिंग')}
                shop={t('Apna Kirana', 'अपना किराना')}
                distance="1.2 km"
                pay={t('₹11,000/mo', '₹11,000/माह')}
                verified
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function JobCard({
  title,
  shop,
  distance,
  pay,
  verified,
}: {
  title: string;
  shop: string;
  distance: string;
  pay: string;
  verified?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-bold text-ink">{title}</p>
          <p className="text-xs text-ink-soft">{shop}</p>
        </div>
        {verified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-800">
            <ShieldCheckIcon className="h-3 w-3" />
            {t('Verified', 'सत्यापित')}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-ink-soft">
          <span className="inline-flex items-center gap-1">
            <MapPinIcon className="h-3.5 w-3.5 text-saffron-500" />
            {distance}
          </span>
          <span className="text-brand-700">{pay}</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-bold text-white">
          <PhoneIcon className="h-3 w-3" />
          {t('Call', 'कॉल')}
        </span>
      </div>
    </div>
  );
}
