import { useState } from 'react';
import { listCases, createCase } from '../services/case.service';
import { CaseSummary } from '../types/case.types';
import { toast } from '../utils/toast';

export const useCases = () => {
  const [cases, setCases] = useState<CaseSummary[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ Auto-generate case number
  const generateCaseNumber = () => {
    const year = new Date().getFullYear();
    const stored = localStorage.getItem('last_case_num');
    const next = stored ? parseInt(stored) + 1 : 1;
    localStorage.setItem('last_case_num', String(next));
    return `CASE-${year}-${String(next).padStart(3, '0')}`;
  };

  // ✅ Fetch all cases
  const fetchCases = async () => {
    setLoading(true);
    try {
      const data = await listCases();
      setCases(data);
    } catch {
      toast.error('Failed to fetch cases');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Add new case
  const addCase = async (payload: {
    title: string;
    description?: string;
    status?: string;
  }) => {
    try {
      const case_number = generateCaseNumber();
      const body = {
        case_number, // ✅ send this to backend
        title: payload.title,
        description: payload.description,
        status: payload.status || 'active',
      };

      const newCase = await createCase(body);
      setCases((prev) => [...prev, newCase]);
      toast.success(`Case ${case_number} created successfully`);
    } catch (err: any) {
      console.error('❌ Error creating case:', err);
      console.error('Backend response:', err.response?.data);
      toast.error(err.message || 'Failed to create case');
    }
  };

  return {
    cases,
    fetchCases,
    createCase: addCase,
    loading,
  };
};
