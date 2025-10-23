export interface SearchQuery {
  q: string;
  filters?: {
    types?: string[];
    dateFrom?: string;
    dateTo?: string;
    parties?: string[];
  };
  page?: number;
  pageSize?: number;
}

// src/types/search.types.ts

export interface SearchResult {
  id: string;
  documentId: string;
  caseId: string;
  docType: 'contract' | 'email' | 'evidence';
  title: string;
  snippet: string;
  score: number;
  occurredAt: string; // ✅ new field
}

export interface SearchResponse {
  total: number;
  results: SearchResult[];
}

