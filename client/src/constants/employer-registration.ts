import type { Bilingual } from './site';
import type { IconComponent } from './landing-content';
import {
  PhoneIcon,
  BuildingIcon,
  MapPinIcon,
  UsersIcon,
  BriefcaseIcon,
  ShieldCheckIcon,
  GiftIcon,
  SearchIcon,
} from '@/components/landing/icons';

// NOTE: The dropdown/choice lists (categories, sizes, roles, perks, states,
// districts, designations, etc.) now come from the backend API — see
// `useOptions` / `useStates` / `useDistricts`. Only wizard chrome constants
// live here.

export interface StepMeta {
  id: number;
  title: Bilingual;
  short: Bilingual;
  Icon: IconComponent;
}

export const STEPS: StepMeta[] = [
  { id: 1, Icon: PhoneIcon, title: { en: 'Account & Verification', hi: 'खाता और सत्यापन' }, short: { en: 'Account', hi: 'खाता' } },
  { id: 2, Icon: BuildingIcon, title: { en: 'Organization Details', hi: 'संस्था का विवरण' }, short: { en: 'Organization', hi: 'संस्था' } },
  { id: 3, Icon: MapPinIcon, title: { en: 'Location', hi: 'स्थान' }, short: { en: 'Location', hi: 'स्थान' } },
  { id: 4, Icon: UsersIcon, title: { en: 'Contact Person', hi: 'संपर्क व्यक्ति' }, short: { en: 'Contact', hi: 'संपर्क' } },
  { id: 5, Icon: BriefcaseIcon, title: { en: 'Hiring Needs & Perks', hi: 'भर्ती ज़रूरतें और सुविधाएँ' }, short: { en: 'Hiring', hi: 'भर्ती' } },
  { id: 6, Icon: ShieldCheckIcon, title: { en: 'Verification & Agreement', hi: 'सत्यापन और सहमति' }, short: { en: 'Verify', hi: 'सत्यापन' } },
];

export const TOTAL_STEPS = STEPS.length;

export interface TrustPoint {
  Icon: IconComponent;
  title: Bilingual;
  description: Bilingual;
}

export const TRUST_POINTS: TrustPoint[] = [
  {
    Icon: ShieldCheckIcon,
    title: { en: 'Become a Verified Employer', hi: 'सत्यापित नियोक्ता बनें' },
    description: {
      en: 'Add a few trust details to earn the verified badge and rank higher.',
      hi: 'भरोसे की कुछ जानकारी जोड़कर सत्यापित बैज पाएं और ऊपर दिखें।',
    },
  },
  {
    Icon: MapPinIcon,
    title: { en: 'Reach nearby workers fast', hi: 'पास के कामगारों तक जल्दी पहुँचें' },
    description: {
      en: 'We match your jobs to workers living close to your premises.',
      hi: 'हम आपकी नौकरियाँ पास रहने वाले कामगारों से जोड़ते हैं।',
    },
  },
  {
    Icon: GiftIcon,
    title: { en: 'Free to start', hi: 'शुरू करना मुफ्त' },
    description: {
      en: 'Register and post your first jobs without paying anything.',
      hi: 'रजिस्टर करें और बिना कुछ चुकाए पहली नौकरियाँ पोस्ट करें।',
    },
  },
  {
    Icon: SearchIcon,
    title: { en: 'Post in your language', hi: 'अपनी भाषा में पोस्ट करें' },
    description: {
      en: 'Fill this form and post jobs in English or Hindi — your choice.',
      hi: 'यह फॉर्म भरें और नौकरियाँ अंग्रेज़ी या हिंदी में पोस्ट करें।',
    },
  },
];
