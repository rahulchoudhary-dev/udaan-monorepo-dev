import api from '@/lib/axios';

export interface OrganizationLocationPayload {
  address: string;
  stateId: number | null;
  districtId: number | null;
  city: string | null;
  area: string | null;
  pincode: string | null;
  isPrimary: boolean;
}

export interface CreateOrganizationPayload {
  mobile: string;
  whatsapp: string | null;
  email: string | null;
  password: string | null;
  preferredLanguage: 'en' | 'hi';
  name: string;
  businessCategory: string;
  organizationSize: string | null;
  yearEstablished: string | null;
  about: string | null;
  website: string | null;
  logoName: string | null;
  premisesPhotoName: string | null;
  contactName: string;
  designation: string | null;
  contactNumber: string | null;
  contactEmail: string | null;
  preferredContactMethod: string | null;
  preferredTimings: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  otherPerks: string | null;
  roles: string[];
  employmentTypes: string[];
  shiftPatterns: string[];
  perks: string[];
  legalEntityType: string | null;
  gstin: string | null;
  udyam: string | null;
  pan: string | null;
  licenseNumber: string | null;
  authorizedPersonName: string | null;
  idProofName: string | null;
  agreeTerms: boolean;
  consentContact: boolean;
  locations: OrganizationLocationPayload[];
}

export interface CreateOrganizationResponse {
  id: number;
  status: string;
  message: string;
}

/** Submits a completed employer registration. */
export const createOrganization = async (
  payload: CreateOrganizationPayload
): Promise<CreateOrganizationResponse> => {
  const { data } = await api.post<CreateOrganizationResponse>('/organizations', payload);
  return data;
};
