import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../shared/Button';
import { CaseSummary } from '../../types/case.types';

const CaseCard: React.FC<{ caseItem: CaseSummary }> = ({ caseItem }) => {
  const navigate = useNavigate();

  return (
    <div className="card border-0 shadow-sm rounded-4 p-3 mb-3">
      <h5 className="fw-semibold">{caseItem.title}</h5>
      <p className="text-muted">
        Case Number: {caseItem.case_number || 'N/A'}
      </p>
      <div className="d-flex justify-content-between align-items-center">
        <Button onClick={() => navigate(`/documents/${caseItem.id}`)}>
          Open Folder
        </Button>


        <Button variant="secondary" onClick={() => navigate(`/analytics/${caseItem.id}`)}>
          Run Analysis
        </Button>
      </div>
    </div>
  );
};

export default CaseCard;
