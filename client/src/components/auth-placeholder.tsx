import Link from 'next/link';
import { Logo } from '@/components/landing/logo';
import { ArrowRightIcon } from '@/components/landing/icons';

/**
 * Simple placeholder for the /login and /register routes so the landing-page
 * CTAs navigate somewhere real. Replace with the actual auth flow later.
 */
export function AuthPlaceholder({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register';
  const titleEn = isRegister ? 'Create your account' : 'Welcome back';
  const titleHi = isRegister ? 'अपना खाता बनाएं' : 'वापसी पर स्वागत है';
  const altHref = isRegister ? '/login' : '/register';
  const altEn = isRegister ? 'Already have an account? Login' : 'New here? Register free';
  const altHi = isRegister ? 'पहले से खाता है? लॉगिन करें' : 'नए हैं? मुफ्त रजिस्टर करें';

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-hero-gradient px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-brand-100 bg-white p-8 text-center shadow-xl sm:p-10">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>

        <h1 className="mt-8 text-2xl font-extrabold text-ink">{titleEn}</h1>
        <p lang="hi" className="text-base font-semibold text-brand-700">
          {titleHi}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          This is a placeholder screen. Sign-in and registration will be
          connected here.
          <span lang="hi" className="mt-1 block">
            यह एक नमूना स्क्रीन है। लॉगिन और रजिस्ट्रेशन यहाँ जोड़े जाएंगे।
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-3">
          {isRegister ? (
            <Link
              href="/register/employer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-saffron-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-saffron-600/25 transition hover:bg-saffron-600"
            >
              Register as an organization · <span lang="hi">संस्था रजिस्टर करें</span>
            </Link>
          ) : (
            <span className="inline-flex min-h-12 items-center justify-center rounded-full bg-saffron-500 px-6 py-3 text-base font-semibold text-white opacity-90">
              Login (coming soon)
            </span>
          )}
          <Link
            href={altHref}
            className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {altEn} · <span lang="hi">{altHi}</span>
          </Link>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition hover:text-brand-700"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          Back to home · <span lang="hi">होम पर वापस</span>
        </Link>
      </div>
    </main>
  );
}
