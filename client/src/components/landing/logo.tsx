import { siteConfig } from '@/constants/site';
import { LogoMark } from './icons';

/** The two-tone Udaan wordmark. Colours are controlled via className props. */
export function Wordmark({
  className = '',
  accentClassName = 'text-saffron-500',
}: {
  className?: string;
  accentClassName?: string;
}) {
  return (
    <span className={className}>
      {siteConfig.wordmark.lead}
      <span className={accentClassName}>{siteConfig.wordmark.trail}</span>
    </span>
  );
}

/** Logo mark + wordmark lockup. Purely presentational — wrap in a link/anchor
 *  at the call site as needed. */
export function Logo({
  className = '',
  iconClassName = 'h-6 w-6',
  wordmarkClassName = 'text-xl font-extrabold tracking-tight text-ink',
}: {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md">
        <LogoMark className={iconClassName} />
      </span>
      <Wordmark className={wordmarkClassName} />
    </span>
  );
}
