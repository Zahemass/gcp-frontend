import { useState, useCallback } from 'react';
import { SearchResponse } from '../types/search.types';
import { search } from '../services/search.service';

/**
 * Custom hook: useSearch
 * Handles document search queries with loading + error states.
 */
export const useSearch = () => {
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (query: string) => {
    if (!query.trim()) return; // skip empty queries
    setLoading(true);
    setError(null);

    try {
      const res = await search(query);
      setResults(res);
    } catch (err: any) {
      console.error('Search error:', err);
      setError('Unable to fetch search results. Please try again.');
      setResults(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, run };
};
