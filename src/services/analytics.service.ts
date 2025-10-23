// ✅ Live Analysis Service – connects frontend to backend /analysis routes

import { api } from './api.service';
import { AnalyticsData } from '../types/analytics.types';

/**
 * Get overall analytics summary for a specific case.
 * Backend endpoint: GET /api/v1/analysis/:caseId
 */
export const getAnalytics = async (caseId: string): Promise<AnalyticsData> => {
  try {
    const response = await api.get(`/analysis/${caseId}`);

    // ✅ Expected backend structure: { success: true, data: {...} }
    if (response.data?.success && response.data?.data) {
      return response.data.data as AnalyticsData;
    }

    // 🩹 Fallback if backend sends raw object instead
    return response.data as AnalyticsData;
  } catch (error: any) {
    console.error('❌ [Analysis Service] Failed to fetch analytics:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch analytics');
  }
};

/**
 * Get AI-calculated risk score for a case.
 * Backend endpoint: GET /api/v1/analysis/:caseId/risk
 */
export const getRiskScore = async (caseId: string): Promise<number> => {
  try {
    const response = await api.get(`/analysis/${caseId}/risk`);

    // ✅ Expected structure: { success: true, data: { riskScore: number } }
    if (response.data?.success && response.data?.data?.riskScore !== undefined) {
      return response.data.data.riskScore;
    }

    // 🩹 Fallback for direct numeric response
    return response.data.riskScore || 0;
  } catch (error: any) {
    console.error('❌ [Analysis Service] Failed to fetch risk score:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch risk score');
  }
};

/**
 * Get contradictions detected by AI for a given case.
 * Backend endpoint: GET /api/v1/analysis/:caseId/contradictions
 */
export const getContradictions = async (caseId: string): Promise<any[]> => {
  try {
    const response = await api.get(`/analysis/${caseId}/contradictions`);

    // ✅ Expected backend structure: { success: true, data: [...] }
    if (response.data?.success && Array.isArray(response.data.data)) {
      return response.data.data;
    }

    // 🩹 Fallback in case backend sends direct array
    return Array.isArray(response.data) ? response.data : [];
  } catch (error: any) {
    console.error('❌ [Analysis Service] Failed to fetch contradictions:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch contradictions');
  }
};
