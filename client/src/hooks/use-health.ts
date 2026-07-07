'use client';

import { useQuery } from '@tanstack/react-query';
import { getHealth } from '@/services/health.service';

/** TanStack Query hook that reads the backend health status. */
export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
  });
}
