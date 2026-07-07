'use client';

import { useQuery } from '@tanstack/react-query';
import { getStates, getDistricts } from '@/services/locations.service';

export function useStates() {
  return useQuery({
    queryKey: ['states'],
    queryFn: getStates,
    staleTime: 1000 * 60 * 60,
  });
}

/** Loads districts for a state. Disabled until a state is selected. */
export function useDistricts(stateId: number | null) {
  return useQuery({
    queryKey: ['districts', stateId],
    queryFn: () => getDistricts(stateId as number),
    enabled: stateId != null,
    staleTime: 1000 * 60 * 60,
  });
}
