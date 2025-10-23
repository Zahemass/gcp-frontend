import { DocumentGraphData } from '../types/graph.types';

export const getDocumentGraph = async (caseId: string): Promise<DocumentGraphData> => {
  await new Promise((r) => setTimeout(r, 300));
  return {
    nodes: [
      { id: '1', label: 'Contract.pdf', type: 'contract' },
      { id: '2', label: 'Supplier Email.eml', type: 'email' },
      { id: '3', label: 'Receipt.pdf', type: 'evidence' },
    ],
    edges: [
      { source: '1', target: '2', relation: 'refers' },
      { source: '1', target: '3', relation: 'contradicts' },
      { source: '2', target: '3', relation: 'supports' },
    ],
  };
};
