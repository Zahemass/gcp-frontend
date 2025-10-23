import React, { useEffect, useState } from 'react';
import Button from '../components/shared/Button';
import Loader from '../components/shared/Loader';
import CaseList from '../components/Case/CaseList';
import CreateCaseModal from '../components/Case/CreateCaseModal';
import { useCases } from '../hooks/useCase';

const DashboardPage: React.FC = () => {
  const { cases, loading, fetchCases, createCase } = useCases();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchCases();
  }, []);

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Dashboard Overview</h3>
        <Button onClick={() => setShowModal(true)}>+ Create Case</Button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <CaseList cases={cases} />
          {cases.length === 0 && (
            <div className="text-center text-muted mt-5">
              No cases yet. Create one to get started.
            </div>
          )}
        </>
      )}

      <CreateCaseModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onCreate={(data) => {
          createCase(data);
          setShowModal(false);
        }}
      />
    </div>
  );
};

export default DashboardPage;
