/**
 * Single source of truth for brand-level information. Anything that mentions
 * the product name, contact details or supported languages should read from
 * here so the brand can be changed in exactly one place.
 */

/** A string available in both English and Hindi. */
export interface Bilingual {
  en: string;
  hi: string;
}

export const siteConfig = {
  name: 'Udaan',
  /** Two-tone wordmark: `lead` in the base colour, `trail` in the accent. */
  wordmark: { lead: 'Ud', trail: 'aan' },
  nameHi: 'उड़ान',

  seo: {
    title: 'Udaan — Find work near home. Find staff nearby.',
    description:
      'Udaan is the simplest bridge between local employers and local workers in small-town India. Voice-first job posting, verified employers, and jobs near home — free for workers, in your language.',
  },

  tagline: {
    en: 'The simplest bridge between local employers and local workers. Free for workers, in your language.',
    hi: 'स्थानीय नियोक्ताओं और कामगारों के बीच सबसे आसान पुल। कामगारों के लिए मुफ्त, आपकी भाषा में।',
  } satisfies Bilingual,

  contact: {
    email: 'hello@udaan.in',
    phoneLabel: '1800-000-000',
    phoneHref: 'tel:+911800000000',
  },

  languages: ['English', 'हिंदी', 'मराठी', 'ગુજરાતી'],

  storageKeys: {
    language: 'udaan-lang',
  },
} as const;
