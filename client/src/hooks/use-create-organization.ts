'use client';

import { useMutation } from '@tanstack/react-query';
import { createOrganization } from '@/services/organizations.service';

/** Mutation for submitting the employer registration. */
export function useCreateOrganization() {
  return useMutation({ mutationFn: createOrganization });
}
