//src/components/pages/AnalysisPage.tsx
import React from 'react';
import ContradictionPanel from '../components/Analysis/ContradictionPanel';
import RiskScore from '../components/Analysis/RiskScore';
import BriefGenerator from '../components/Analysis/BriefGenerator';
import Card from '../components/shared/Card';
import Loader from '../components/shared/Loader';
import ErrorAlert from '../components/shared/ErrorAlert';
import { exportAsPDF, exportAsWord } from '../utils/exporter';

const AnalysisPage: React.FC = () => {
  const loading = false;
  const error: string | null = null;
  const exportContainerId = 'analysis-report';

  return (
    <div className="container-fluid py-4">
      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <Card
            title="Contradictions & AI Brief"
            actions={
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-outline-secondary btn-sm d-flex align-items-center"
                  onClick={() =>
                    exportAsWord(exportContainerId, 'CaseFlow_Analysis')
                  }
                >
                  <i className="bi bi-file-earmark-word me-2" /> Export as Word
                </button>
                <button
                  className="btn btn-primary btn-sm d-flex align-items-center"
                  onClick={() =>
                    exportAsPDF(exportContainerId, 'CaseFlow_Analysis')
                  }
                >
                  <i className="bi bi-file-earmark-pdf me-2" /> Export as PDF
                </button>
              </div>
            }
          >
            {loading && <Loader text="Generating insights…" />}
            {error && <ErrorAlert message={error} />}

            {!loading && !error && (
              <div id={exportContainerId}>
                <ContradictionPanel
                  items={[
                    {
                      id: 'c1',
                      claim: 'Shipment on Mar 15',
                      sourceA: 'Email 03/14: "Shipping tomorrow"',
                      sourceB: 'Receipt: Mar 22',
                      verdict: 'conflict' as const,
                    },
                    {
                      id: 'c2',
                      claim: 'Payment due Net 30',
                      sourceA: 'Contract §4.2',
                      sourceB: 'Invoice terms Net 30',
                      verdict: 'match' as const,
                    },
                  ]}
                />
                <div className="mt-4">
                  <BriefGenerator />
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="col-12 col-lg-5">
          <RiskScore
            score={0.68}
            explanation="Late shipment + repeated delays raise breach likelihood."
          />
          <div className="mt-3">
            <Card title="Notes & Suggestions">
              <ul className="mb-0">
                <li>Upload more emails between Feb–Mar to improve confidence.</li>
                <li>Add signed POs to confirm agreed delivery windows.</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;
