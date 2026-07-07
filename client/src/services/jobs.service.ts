import api from '@/lib/axios';
import type { OptionLabel } from './auth.service';

export type JobStatus = 'open' | 'paused' | 'closed' | 'filled' | 'draft';

export interface Job {
  id: number;
  title: string;
  status: JobStatus;
  openings: number;
  positionsFilled: number;
  views: number;
  applicantsCount: number;
  role: OptionLabel | null;
  employmentType: OptionLabel | null;
  shiftPattern: OptionLabel | null;
  description: string;
  responsibilities: string | null;
  salary: { min: number | null; max: number | null; period: string };
  experience: string | null;
  education: string | null;
  genderPreference: string;
  ageRange: { min: number | null; max: number | null };
  contactNumber: string | null;
  location: { id: number; address: string; city: string | null; state: string | null; district: string | null } | null;
  perks: OptionLabel[];
  postedAt: string;
  closedAt: string | null;
  createdAt: string;
}

export interface CreateJobPayload {
  title: string;
  role: string | null;
  employmentType: string | null;
  shiftPattern: string | null;
  locationId: number | null;
  description: string;
  responsibilities: string | null;
  openings: number;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryPeriod: string;
  experience: string | null;
  education: string | null;
  genderPreference: string;
  minAge: number | null;
  maxAge: number | null;
  contactNumber: string | null;
  perks: string[];
}

export const getJobs = async (): Promise<Job[]> => {
  const { data } = await api.get<Job[]>('/jobs');
  return data;
};

export const createJob = async (payload: CreateJobPayload): Promise<Job> => {
  const { data } = await api.post<Job>('/jobs', payload);
  return data;
};

export const updateJobStatus = async (id: number, status: JobStatus): Promise<Job> => {
  const { data } = await api.patch<Job>(`/jobs/${id}/status`, { status });
  return data;
};
