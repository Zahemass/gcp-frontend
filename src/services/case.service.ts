import { api } from './api.service';
import { CaseSummary, CaseDetail } from '../types/case.types';

/**
 * Create Case
 */
export const createCase = async (payload: {
  case_number: string;     // ✅ now sending case_number
  title: string;
  description?: string;
  status?: string;
}): Promise<CaseSummary> => {
  try {
    const response = await api.post('/cases', payload, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data.data || response.data;
  } catch (error: any) {
    console.error('❌ Failed to create case:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Failed to create case');
  }
};

/**
 * Get all Cases
 */
export const listCases = async (): Promise<CaseSummary[]> => {
  try {
    const response = await api.get('/cases');
    return response.data.data || response.data;
  } catch (error: any) {
    console.error('❌ Failed to fetch cases:', error);
    throw new Error(error.response?.data?.message || 'Failed to load cases');
  }
};

/**
 * Get single Case
 */
export const getCase = async (id: string): Promise<CaseDetail> => {
  try {
    const response = await api.get(`/cases/${id}`);
    return response.data.data || response.data;
  } catch (error: any) {
    console.error(`❌ Failed to fetch case ${id}:`, error);
    throw new Error(error.response?.data?.message || 'Failed to load case details');
  }
};
