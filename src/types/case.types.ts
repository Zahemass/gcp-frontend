export type CaseStatus = 'active' | 'in_review' | 'closed';

export interface CaseSummary {
  id?: string;
  case_number: string;
  title: string;
  description?: string;
  status: CaseStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CaseDetail extends CaseSummary {}
