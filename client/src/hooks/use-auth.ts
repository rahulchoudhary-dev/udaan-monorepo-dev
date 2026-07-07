'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { login, sendOtp, getMe } from '@/services/auth.service';
import { clearToken, hasToken } from '@/lib/auth';

/** Fetches the logged-in organization's profile. Enabled only when a token exists. */
export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: getMe,
    enabled: typeof window !== 'undefined' && hasToken(),
    retry: false,
    staleTime: 1000 * 30,
  });
}

export function useLogin() {
  return useMutation({ mutationFn: login });
}

export function useSendOtp() {
  return useMutation({ mutationFn: sendOtp });
}

/** Returns a logout function that clears the token, cache, and redirects. */
export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return () => {
    clearToken();
    queryClient.clear();
    router.replace('/login');
  };
}
