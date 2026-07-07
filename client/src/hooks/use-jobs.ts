'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getJobs, createJob, updateJobStatus, type JobStatus } from '@/services/jobs.service';
import { hasToken } from '@/lib/auth';

export function useJobs() {
  return useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
    enabled: typeof window !== 'undefined' && hasToken(),
    retry: false,
  });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createJob,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['jobs'] }),
  });
}

export function useUpdateJobStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: JobStatus }) => updateJobStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['jobs'] }),
  });
}
