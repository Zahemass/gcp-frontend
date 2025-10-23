export type DocumentType = 'contract' | 'email' | 'deposition' | 'evidence' | 'other';

export interface DocumentMeta {
  id: string;
  caseId: string;
  name: string;
  type: DocumentType;
  uploadedAt: string;
  sizeKB: number;
  author?: string;
  url?: string;
  snippet?: string;
}
