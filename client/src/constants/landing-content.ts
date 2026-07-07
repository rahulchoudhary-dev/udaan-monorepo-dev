import type { ComponentType } from 'react';
import type { Bilingual } from './site';
import type { CtaVariant } from '@/components/landing/ui';
import {
  type IconProps,
  MicIcon,
  MapPinIcon,
  ShieldCheckIcon,
  PhoneIcon,
  GlobeIcon,
  VideoIcon,
  GiftIcon,
  SmartphoneIcon,
  BriefcaseIcon,
  StoreIcon,
  UsersIcon,
  StarIcon,
  FlagIcon,
  SearchIcon,
  UserPlusIcon,
} from '@/components/landing/icons';

export type IconComponent = ComponentType<IconProps>;
export type Tone = 'brand' | 'saffron';

/* ------------------------------------------------------------------ stats */

export interface Stat {
  Icon: IconComponent;
  value: string;
  label: Bilingual;
}

export const STATS: Stat[] = [
  { Icon: BriefcaseIcon, value: '12,000+', label: { en: 'Jobs posted', hi: 'नौकरियाँ पोस्ट हुईं' } },
  { Icon: StoreIcon, value: '3,500+', label: { en: 'Local employers', hi: 'स्थानीय नियोक्ता' } },
  { Icon: MapPinIcon, value: '120+', label: { en: 'Towns covered', hi: 'शहर व कस्बे' } },
];

/* --------------------------------------------------------------- problems */

export interface ProblemCard {
  tone: Tone;
  Icon: IconComponent;
  title: Bilingual;
  body: Bilingual;
  points: Bilingual[];
}

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    tone: 'brand',
    Icon: UsersIcon,
    title: { en: 'Looking for work?', hi: 'काम की तलाश है?' },
    body: {
      en: 'You are ready to work hard, but jobs feel far away, information is confusing, and many listings turn out to be fake or ask for money.',
      hi: 'आप मेहनत करने को तैयार हैं, पर नौकरियाँ दूर लगती हैं, जानकारी उलझन भरी होती है, और कई नौकरियाँ नकली निकलती हैं या पैसे माँगती हैं।',
    },
    points: [
      { en: 'Jobs are too far from home', hi: 'नौकरियाँ घर से बहुत दूर' },
      { en: 'Fake jobs waste your time', hi: 'नकली नौकरियाँ समय बर्बाद करती हैं' },
      { en: 'Forms are hard to fill', hi: 'फॉर्म भरना मुश्किल' },
    ],
  },
  {
    tone: 'saffron',
    Icon: StoreIcon,
    title: { en: 'Looking for staff?', hi: 'स्टाफ की ज़रूरत है?' },
    body: {
      en: 'Your shop needs a reliable helper, cook, cleaner or counter person — but finding someone nearby who you can trust takes days of asking around.',
      hi: 'आपकी दुकान को भरोसेमंद हेल्पर, रसोइया, सफाईकर्मी या काउंटर वाला चाहिए — पर पास में भरोसेमंद व्यक्ति ढूँढने में कई दिन लग जाते हैं।',
    },
    points: [
      { en: 'Word-of-mouth is slow', hi: 'जान-पहचान से ढूँढना धीमा' },
      { en: 'Hard to find nearby workers', hi: 'पास के कामगार मिलना मुश्किल' },
      { en: 'No time for long posts', hi: 'लंबी पोस्ट लिखने का समय नहीं' },
    ],
  },
];

/* ------------------------------------------------------------ how it works */

export interface Step {
  Icon: IconComponent;
  label: Bilingual;
}

export interface Flow {
  tone: Tone;
  label: Bilingual;
  steps: Step[];
}

export const FLOWS: Flow[] = [
  {
    tone: 'brand',
    label: { en: 'For Workers', hi: 'कामगारों के लिए' },
    steps: [
      { Icon: UserPlusIcon, label: { en: 'Register with your phone number', hi: 'अपने फोन नंबर से रजिस्टर करें' } },
      { Icon: SearchIcon, label: { en: 'See verified jobs near you', hi: 'पास की सत्यापित नौकरियाँ देखें' } },
      { Icon: PhoneIcon, label: { en: 'Call or apply in one tap', hi: 'एक टैप में कॉल करें या अप्लाई करें' } },
    ],
  },
  {
    tone: 'saffron',
    label: { en: 'For Employers', hi: 'दुकानदारों के लिए' },
    steps: [
      { Icon: StoreIcon, label: { en: 'Register your shop', hi: 'अपनी दुकान रजिस्टर करें' } },
      { Icon: MicIcon, label: { en: 'Post a job by speaking it', hi: 'बोलकर नौकरी पोस्ट करें' } },
      { Icon: UsersIcon, label: { en: 'Get nearby applicants', hi: 'पास के आवेदक पाएं' } },
    ],
  },
];

/* --------------------------------------------------------------- features */

export interface Feature {
  Icon: IconComponent;
  label: Bilingual;
  description: Bilingual;
}

export const FEATURES: Feature[] = [
  {
    Icon: MicIcon,
    label: { en: 'Voice-first posting', hi: 'बोलकर पोस्ट करें' },
    description: { en: 'Just speak your job. No typing needed.', hi: 'बस बोलें, टाइप करने की ज़रूरत नहीं।' },
  },
  {
    Icon: MapPinIcon,
    label: { en: 'Nearby jobs', hi: 'पास की नौकरियाँ' },
    description: { en: 'Work close to home, sorted by distance.', hi: 'घर के पास काम, दूरी के हिसाब से।' },
  },
  {
    Icon: ShieldCheckIcon,
    label: { en: 'Verified employers', hi: 'सत्यापित नियोक्ता' },
    description: { en: 'Real local shops only — no fake jobs.', hi: 'सिर्फ असली दुकानें — कोई नकली नौकरी नहीं।' },
  },
  {
    Icon: PhoneIcon,
    label: { en: 'Direct call / WhatsApp', hi: 'सीधे कॉल / व्हाट्सएप' },
    description: { en: 'Contact the employer in one tap.', hi: 'एक टैप में नियोक्ता से बात करें।' },
  },
  {
    Icon: GlobeIcon,
    label: { en: 'Local language', hi: 'आपकी भाषा' },
    description: { en: 'Use the app in Hindi and more.', hi: 'ऐप हिंदी व अन्य भाषाओं में।' },
  },
  {
    Icon: VideoIcon,
    label: { en: 'Video mini-profiles', hi: 'वीडियो प्रोफाइल' },
    description: { en: 'Show your skills in a short video.', hi: 'छोटे वीडियो में हुनर दिखाएं।' },
  },
  {
    Icon: GiftIcon,
    label: { en: 'Free for workers', hi: 'कामगारों के लिए मुफ्त' },
    description: { en: 'Finding a job is always free.', hi: 'नौकरी ढूँढना हमेशा मुफ्त।' },
  },
  {
    Icon: SmartphoneIcon,
    label: { en: 'Works on any phone', hi: 'किसी भी फोन पर चले' },
    description: { en: 'Light and fast on slow internet.', hi: 'धीमे इंटरनेट पर भी तेज़।' },
  },
];

/* ------------------------------------------------------- audience segments */

export interface AudienceSegment {
  id: string;
  tone: Tone;
  Icon: IconComponent;
  title: Bilingual;
  subtitle: Bilingual;
  benefits: Bilingual[];
  cta: {
    Icon: IconComponent;
    label: Bilingual;
    href: string;
    variant: CtaVariant;
  };
}

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: 'workers',
    tone: 'brand',
    Icon: UsersIcon,
    title: { en: 'For Workers', hi: 'कामगारों के लिए' },
    subtitle: { en: 'Find honest work near your home', hi: 'घर के पास ईमानदार काम पाएं' },
    benefits: [
      { en: '100% free — always', hi: '100% मुफ्त — हमेशा' },
      { en: 'Only verified, real jobs', hi: 'सिर्फ सत्यापित, असली नौकरियाँ' },
      { en: 'Apply with one tap or a call', hi: 'एक टैप या कॉल से अप्लाई करें' },
      { en: 'Add a video profile in your language', hi: 'अपनी भाषा में वीडियो प्रोफाइल जोड़ें' },
    ],
    cta: {
      Icon: BriefcaseIcon,
      label: { en: 'Find Jobs — Register', hi: 'नौकरी खोजें — रजिस्टर करें' },
      href: '/register',
      variant: 'light',
    },
  },
  {
    id: 'employers',
    tone: 'saffron',
    Icon: StoreIcon,
    title: { en: 'For Employers', hi: 'दुकानदारों के लिए' },
    subtitle: { en: 'Hire trusted local staff in minutes', hi: 'मिनटों में भरोसेमंद स्थानीय स्टाफ रखें' },
    benefits: [
      { en: 'Post a job by speaking — under a minute', hi: 'बोलकर नौकरी पोस्ट करें — एक मिनट में' },
      { en: 'Reach workers right in your area', hi: 'अपने इलाके के कामगारों तक पहुँचें' },
      { en: 'Free tier to start hiring today', hi: 'आज से भर्ती शुरू करने के लिए मुफ्त' },
      { en: 'Get a verified badge to build trust', hi: 'भरोसे के लिए सत्यापित बैज पाएं' },
    ],
    cta: {
      Icon: MicIcon,
      label: { en: 'Post a Job — Register', hi: 'नौकरी पोस्ट करें — रजिस्टर करें' },
      href: '/register',
      variant: 'accent',
    },
  },
];

/* ---------------------------------------------------------- trust & safety */

export interface SafetyPoint {
  Icon: IconComponent;
  title: Bilingual;
  description: Bilingual;
}

export const SAFETY_POINTS: SafetyPoint[] = [
  {
    Icon: StoreIcon,
    title: { en: 'Verified real shops', hi: 'सत्यापित असली दुकानें' },
    description: {
      en: 'We check employers so you meet genuine local businesses.',
      hi: 'हम नियोक्ताओं की जाँच करते हैं ताकि आप असली दुकानों से मिलें।',
    },
  },
  {
    Icon: ShieldCheckIcon,
    title: { en: 'No fake jobs, no fees', hi: 'न नकली नौकरी, न फीस' },
    description: {
      en: 'Workers never pay to find or apply for a job.',
      hi: 'कामगार नौकरी ढूँढने या अप्लाई करने के लिए कभी पैसे नहीं देते।',
    },
  },
  {
    Icon: StarIcon,
    title: { en: 'Ratings & reviews', hi: 'रेटिंग और समीक्षा' },
    description: {
      en: 'Honest ratings help everyone choose with confidence.',
      hi: 'ईमानदार रेटिंग सबको भरोसे से चुनने में मदद करती है।',
    },
  },
  {
    Icon: FlagIcon,
    title: { en: 'Easy to report', hi: 'शिकायत करना आसान' },
    description: {
      en: 'One tap to report anything that feels wrong.',
      hi: 'कुछ भी गलत लगे तो एक टैप में शिकायत करें।',
    },
  },
];

/* ----------------------------------------------------------- testimonials */

export interface Testimonial {
  initials: string;
  avatarClass: string;
  name: Bilingual;
  role: Bilingual;
  quote: Bilingual;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    initials: 'RB',
    avatarClass: 'bg-brand-600',
    name: { en: 'Rahul Balai', hi: 'राहुल बलाई' },
    role: { en: 'Helper • Indore', hi: 'हेल्पर • इंदौर' },
    quote: {
      en: 'I found a job at a cloth shop just 10 minutes from my home. I only had to press call. No fees, no fake promises.',
      hi: 'मुझे घर से सिर्फ 10 मिनट दूर एक कपड़े की दुकान में काम मिला। बस कॉल दबाना था। न फीस, न झूठे वादे।',
    },
  },
  {
    initials: 'SD',
    avatarClass: 'bg-saffron-500',
    name: { en: 'Sunita Devi', hi: 'सुनीता देवी' },
    role: { en: 'Dhaba owner • Dewas', hi: 'ढाबा मालकिन • देवास' },
    quote: {
      en: 'I spoke into the app in Hindi and my job was posted. By evening I had four helpers from nearby villages calling me.',
      hi: 'मैंने ऐप में हिंदी में बोला और मेरी नौकरी पोस्ट हो गई। शाम तक पास के गाँवों से चार हेल्पर मुझे कॉल कर रहे थे।',
    },
  },
  {
    initials: 'MK',
    avatarClass: 'bg-brand-800',
    name: { en: 'Mohammed Khan', hi: 'मोहम्मद खान' },
    role: { en: 'Salon owner • Ujjain', hi: 'सैलून मालिक • उज्जैन' },
    quote: {
      en: 'The verified badge helped workers trust my shop. Hiring used to take a week — now it takes a day.',
      hi: 'सत्यापित बैज से कामगारों ने मेरी दुकान पर भरोसा किया। पहले भर्ती में हफ्ता लगता था — अब एक दिन।',
    },
  },
];
