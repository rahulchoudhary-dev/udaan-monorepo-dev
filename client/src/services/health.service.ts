import api from '@/lib/axios';

export interface HealthResponse {
  status: string;
  database: string;
  timestamp: string;
}

/** Fetches the backend health status. */
export const getHealth = async (): Promise<HealthResponse> => {
  const { data } = await api.get<HealthResponse>('/health');
  return data;
};
