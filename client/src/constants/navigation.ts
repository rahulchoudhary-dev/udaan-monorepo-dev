import type { Bilingual } from './site';

export interface NavLink {
  href: string;
  label: Bilingual;
}

export interface FooterColumn {
  heading: Bilingual;
  links: NavLink[];
}

/** In-page section links shown in the navbar (and reused in the footer). */
export const PRIMARY_NAV: NavLink[] = [
  { href: '#features', label: { en: 'Features', hi: 'खूबियाँ' } },
  { href: '#how-it-works', label: { en: 'How it works', hi: 'कैसे काम करता है' } },
  { href: '#workers', label: { en: 'For Workers', hi: 'कामगारों के लिए' } },
  { href: '#employers', label: { en: 'For Employers', hi: 'दुकानदारों के लिए' } },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: { en: 'Platform', hi: 'प्लेटफॉर्म' },
    links: PRIMARY_NAV,
  },
  {
    heading: { en: 'Company', hi: 'कंपनी' },
    links: [
      { href: '#', label: { en: 'About us', hi: 'हमारे बारे में' } },
      { href: '#', label: { en: 'Trust & safety', hi: 'भरोसा और सुरक्षा' } },
      { href: '#', label: { en: 'Contact', hi: 'संपर्क' } },
      { href: '#', label: { en: 'Privacy', hi: 'गोपनीयता' } },
    ],
  },
];
