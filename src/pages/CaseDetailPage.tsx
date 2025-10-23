import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCases } from '../hooks/useCase';
import { useCaseContext } from '../context/CaseContext';
import Card from '../components/shared/Card';
import DocumentUpload from '../components/Documents/DocumentUpload';
import DocumentList from '../components/Documents/DocumentList';
import { useDocuments } from '../hooks/useDocuments';
import Button from '../components/shared/Button';

const CaseDetailPage: React.FC = () => {
  const { caseId } = useParams();
  const { setSelectedCaseId } = useCaseContext();
  const { cases, fetchCases } = useCases();
  const caseData = cases.find((c) => c.id === caseId);
  const { docs, refresh } = useDocuments(caseId);

  useEffect(() => {
    fetchCases();
    if (caseId) refresh();
    setSelectedCaseId(caseId || null);
    return () => setSelectedCaseId(null);
  }, [caseId]);

  const handleAnalysis = () => {
    alert(`Running AI analysis for Case ${caseId}`);
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">{caseData?.title || 'Case Details'}</h3>
        <Button variant="secondary" onClick={handleAnalysis}>
          Run Case Analysis
        </Button>
      </div>

      {caseData ? (
        <Card title="Case Information">
          <div className="mb-2">
            <strong>Case Number:</strong> {caseData.case_number}
          </div>
          <div className="mb-2">
            <strong>Status:</strong> {caseData.status}
          </div>
          {caseData.description && (
            <div className="text-muted">{caseData.description}</div>
          )}
        </Card>
      ) : (
        <div className="text-muted">No case found.</div>
      )}

      <div className="mt-4">
        <h5 className="fw-semibold mb-3">Documents</h5>
        <DocumentUpload caseId={caseId || ''} onUploaded={refresh} />
        <DocumentList docs={docs} />
      </div>
    </div>
  );
};

export default CaseDetailPage;
