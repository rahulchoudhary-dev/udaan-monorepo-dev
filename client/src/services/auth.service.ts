import api from '@/lib/axios';

export interface LoginBody {
  mobile: string;
  password?: string;
  otp?: string;
}

export interface LoginResponse {
  token: string;
  organization: { id: number; name: string; mobile: string; status: string };
}

export interface OptionLabel {
  value: string;
  en: string;
  hi: string;
  icon?: string | null;
}

export interface OrgLocation {
  id: number;
  address: string;
  city: string | null;
  area: string | null;
  pincode: string | null;
  isPrimary: boolean;
  state: string | null;
  district: string | null;
}

export interface OrgProfile {
  id: number;
  name: string;
  mobile: string;
  whatsapp: string | null;
  email: string | null;
  status: string;
  verified: boolean;
  preferredLanguage: string;
  createdAt: string;
  category: { value: string; en: string; hi: string } | null;
  size: { value: string; en: string; hi: string } | null;
  designation: { value: string; en: string; hi: string } | null;
  preferredContactMethod: { value: string; en: string; hi: string } | null;
  legalEntityType: { value: string; en: string; hi: string } | null;
  yearEstablished: string | null;
  about: string | null;
  website: string | null;
  logoName: string | null;
  premisesPhotoName: string | null;
  contact: { name: string; number: string | null; email: string | null; timings: string | null };
  hiring: {
    salaryMin: number | null;
    salaryMax: number | null;
    otherPerks: string | null;
    roles: OptionLabel[];
    employmentTypes: OptionLabel[];
    shiftPatterns: OptionLabel[];
    perks: OptionLabel[];
  };
  verification: {
    gstin: string | null;
    udyam: string | null;
    pan: string | null;
    licenseNumber: string | null;
    authorizedPersonName: string | null;
    hasIdProof: boolean;
  };
  locations: OrgLocation[];
}

export const login = async (body: LoginBody): Promise<LoginResponse> => {
  const { data } = await api.post<LoginResponse>('/auth/login', body);
  return data;
};

export const sendOtp = async (mobile: string): Promise<{ message: string }> => {
  const { data } = await api.post<{ message: string }>('/auth/send-otp', { mobile });
  return data;
};

export const getMe = async (): Promise<OrgProfile> => {
  const { data } = await api.get<OrgProfile>('/auth/me');
  return data;
};
