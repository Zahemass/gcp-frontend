import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from 'react';
import { CaseDetail, CaseSummary } from '../types/case.types';
import { listCases, createCase } from '../services/case.service';
import { toast } from '../utils/toast';

interface CaseContextShape {
  cases: CaseSummary[];
  selectedCase?: CaseDetail | null;
  setSelectedCaseId: (id: string | null) => void;
  refresh: () => Promise<void>;
  addCase: (newCase: {
    case_number: string;
    title: string;
    description?: string;
    status?: string;
  }) => Promise<void>;
}

const CaseContext = createContext<CaseContextShape>({
  cases: [],
  selectedCase: null,
  setSelectedCaseId: () => {},
  refresh: async () => {},
  addCase: async () => {},
});

export const CaseProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [cases, setCases] = useState<CaseSummary[]>([]);
  const [selectedCase, setSelectedCase] = useState<CaseDetail | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const refresh = async () => {
    try {
      const data = await listCases();
      setCases(data);

      if (selectedId) {
        const found = data.find((c) => c.id === selectedId);
        setSelectedCase(found || null);
      } else {
        setSelectedCase(null);
      }
    } catch (err: any) {
      console.error('❌ Failed to refresh cases:', err);
      toast.error('Failed to load cases from server');
    }
  };

  const addCase = async (payload: {
  case_number: string;
  title: string;
  description?: string;
  status?: string;
}) => {
  try {
    const newCase = await createCase(payload); // ✅ directly send full payload
    setCases((prev) => [...prev, newCase]);
    toast.success('Case created successfully');
  } catch (error: any) {
    console.error('❌ Error creating case:', error);
    toast.error(error.message || 'Failed to create case');
  }
};


  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (selectedId) refresh();
    else setSelectedCase(null);
  }, [selectedId]);

  const value = useMemo(
    () => ({
      cases,
      selectedCase,
      setSelectedCaseId: setSelectedId,
      refresh,
      addCase,
    }),
    [cases, selectedCase]
  );

  return <CaseContext.Provider value={value}>{children}</CaseContext.Provider>;
};

export const useCaseContext = () => useContext(CaseContext);
