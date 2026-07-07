import api from '@/lib/axios';

export interface ApiState {
  id: number;
  name: string;
}

export interface ApiDistrict {
  id: number;
  name: string;
}

/** All states / union territories. */
export const getStates = async (): Promise<ApiState[]> => {
  const { data } = await api.get<ApiState[]>('/states');
  return data;
};

/** Districts / top cities for a given state. */
export const getDistricts = async (stateId: number): Promise<ApiDistrict[]> => {
  const { data } = await api.get<ApiDistrict[]>(`/states/${stateId}/districts`);
  return data;
};
