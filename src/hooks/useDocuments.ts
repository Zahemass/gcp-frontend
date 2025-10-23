import { useEffect, useState, useCallback } from 'react';
import { listDocuments } from '../services/document.service';
import { DocumentMeta } from '../types/document.types';

export const useDocuments = (caseId?: string) => {
  const [docs, setDocs] = useState<DocumentMeta[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!caseId) {
      setDocs([]);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await listDocuments(caseId);
      setDocs(data);
    } catch (err: any) {
      console.error('Failed to fetch documents:', err);
      setError(err?.message || 'Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  }, [caseId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { docs, loading, error, refresh };
};

export default useDocuments;
