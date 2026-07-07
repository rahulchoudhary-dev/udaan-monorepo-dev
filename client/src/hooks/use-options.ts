'use client';

import { useQuery } from '@tanstack/react-query';
import { getOptions } from '@/services/options.service';

/** Loads the registration option lists. Cached aggressively — they rarely change. */
export function useOptions() {
  return useQuery({
    queryKey: ['options'],
    queryFn: getOptions,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24,
  });
}
