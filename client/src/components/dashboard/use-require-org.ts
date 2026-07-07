'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMe } from '@/hooks/use-auth';
import { getToken, clearToken } from '@/lib/auth';

/**
 * Guards a dashboard page: redirects to /login when there's no token, loads the
 * org profile, and clears an invalid/expired session. Returns the `useMe` query.
 */
export function useRequireOrg() {
  const router = useRouter();
  const query = useMe();

  useEffect(() => {
    if (!getToken()) router.replace('/login');
  }, [router]);

  useEffect(() => {
    if (query.isError) {
      clearToken();
      router.replace('/login');
    }
  }, [query.isError, router]);

  return query;
}
