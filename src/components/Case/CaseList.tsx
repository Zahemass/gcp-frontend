import React from 'react';
import CaseCard from './CaseCard';
import { CaseSummary } from '../../types/case.types';

const CaseList: React.FC<{ cases: CaseSummary[] }> = ({ cases }) => {
  return (
    <div className="row">
      {cases.map((c) => (
        <div className="col-md-6 col-lg-4" key={c.id}>
          <CaseCard caseItem={c} />
        </div>
      ))}
    </div>
  );
};

export default CaseList;
