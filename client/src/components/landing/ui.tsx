import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

export type CtaVariant = 'primary' | 'accent' | 'outline' | 'light' | 'outline-light';

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-4';

const variants: Record<CtaVariant, string> = {
  primary:
    'bg-brand-700 text-white shadow-lg shadow-brand-900/20 hover:bg-brand-800 focus-visible:ring-brand-300/70',
  accent:
    'bg-saffron-500 text-white shadow-lg shadow-saffron-600/25 hover:bg-saffron-600 focus-visible:ring-saffron-300/70',
  outline:
    'border-2 border-brand-700 bg-white/60 text-brand-800 hover:bg-brand-50 focus-visible:ring-brand-300/70',
  light:
    'bg-white text-brand-800 shadow-lg shadow-black/10 hover:bg-brand-50 focus-visible:ring-white/70',
  'outline-light':
    'border-2 border-white/70 text-white hover:bg-white/10 focus-visible:ring-white/70',
};

/** A call-to-action rendered as a Next.js link. */
export function CtaLink({
  href,
  variant = 'primary',
  className = '',
  children,
  ...rest
}: {
  href: string;
  variant?: CtaVariant;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'>) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

/** Small rounded label used above section titles. */
export function Pill({
  children,
  tone = 'brand',
  className = '',
}: {
  children: ReactNode;
  tone?: 'brand' | 'saffron' | 'light';
  className?: string;
}) {
  const tones: Record<string, string> = {
    brand: 'bg-brand-100 text-brand-800',
    saffron: 'bg-saffron-100 text-saffron-700',
    light: 'bg-white/15 text-white ring-1 ring-white/25',
  };
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/** Centered section header with an optional eyebrow pill and bilingual title. */
export function SectionHeading({
  eyebrow,
  titleEn,
  titleHi,
  subtitle,
  className = '',
  align = 'center',
}: {
  eyebrow?: ReactNode;
  titleEn: string;
  titleHi: string;
  subtitle?: ReactNode;
  className?: string;
  align?: 'center' | 'left';
}) {
  const alignment =
    align === 'center' ? 'mx-auto max-w-2xl text-center items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? <div>{eyebrow}</div> : null}
      <h2 className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
        {titleEn}
      </h2>
      <p lang="hi" className="text-lg font-semibold text-brand-700">
        {titleHi}
      </p>
      {subtitle ? (
        <p className="mt-1 text-base leading-relaxed text-ink-soft sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
