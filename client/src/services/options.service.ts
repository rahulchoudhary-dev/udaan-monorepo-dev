import api from '@/lib/axios';

export interface ApiOption {
  value: string;
  label: { en: string; hi: string };
  icon: string | null;
}

export interface OptionsResponse {
  businessCategories: ApiOption[];
  organizationSizes: ApiOption[];
  legalEntityTypes: ApiOption[];
  hiringRoles: ApiOption[];
  employmentTypes: ApiOption[];
  shiftPatterns: ApiOption[];
  contactMethods: ApiOption[];
  perks: ApiOption[];
  designations: ApiOption[];
}

/** Fetches all registration dropdown/choice lists in one request. */
export const getOptions = async (): Promise<OptionsResponse> => {
  const { data } = await api.get<OptionsResponse>('/options');
  return data;
};
