// src/services/search.service.ts
// ✅ Live Search Service – connects frontend to backend /search routes

import { api } from './api.service';
import { SearchResult, SearchResponse } from '../types/search.types';

/**
 * Perform a standard search
 * Endpoint: POST /api/v1/search
 */
export const search = async (query: string): Promise<SearchResponse> => {
  try {
    const response = await api.post('/search', { query });

    // Expect backend response: { success: true, data: { total, results } }
    if (response.data?.success) {
      return response.data.data as SearchResponse;
    }

    // Fallback if backend sends results directly
    return response.data as SearchResponse;
  } catch (error: any) {
    console.error('❌ Search failed:', error.message);
    throw new Error(error.response?.data?.message || 'Search request failed');
  }
};

/**
 * Perform a hybrid AI + Elastic search
 * Endpoint: POST /api/v1/search/hybrid
 */
export const hybridSearch = async (query: string): Promise<SearchResponse> => {
  try {
    const response = await api.post('/search/hybrid', { query });

    if (response.data?.success) {
      return response.data.data as SearchResponse;
    }

    return response.data as SearchResponse;
  } catch (error: any) {
    console.error('❌ Hybrid search failed:', error.message);
    throw new Error(error.response?.data?.message || 'Hybrid search request failed');
  }
};
