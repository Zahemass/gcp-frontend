import React, { useEffect, useState } from 'react';
import StatCard from './StatCard';
import RecentActivity from './RecentActivity';
import Card from '../shared/Card';
import { useCaseContext } from '../../context/CaseContext';
import { getAnalytics } from '../../services/analytics.service';
import { AnalyticsData } from '../../types/analytics.types';

const CaseDashboard: React.FC = () => {
  const { cases } = useCaseContext();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        // Automatically pick the first available case ID, if any
        if (cases.length > 0) {
          const firstCaseId = cases[0].id || '';
          const data = await getAnalytics(firstCaseId);
          setAnalytics(data);
        } else {
          setAnalytics(null);
        }
      } catch (err: any) {
        console.error('❌ Failed to fetch analytics:', err.message || err);
        setError('Failed to load analytics');
      }
    };

    loadAnalytics();
  }, [cases]);

  // ✅ Updated for your backend schema
  const active = cases.filter((c) => c.status === 'active').length;
  const inReview = cases.filter((c) => c.status === 'in_review').length;
  const closed = cases.filter((c) => c.status === 'closed').length;

  return (
    <div className="row g-3">
      {/* Case status summary */}
      <div className="col-12 col-md-4">
        <StatCard title="Active Cases" value={String(active)} sub="Currently in progress" />
      </div>
      <div className="col-12 col-md-4">
        <StatCard title="In Review" value={String(inReview)} sub="Under legal review" />
      </div>
      <div className="col-12 col-md-4">
        <StatCard title="Closed" value={String(closed)} sub="Resolved cases" />
      </div>

      {/* Tips */}
      <div className="col-12 col-lg-8">
        <Card title="Tips">
          <ul className="mb-0">
            <li>
              Use <strong>Search</strong> to find keywords across all uploaded documents.
            </li>
            <li>
              Check <strong>Timeline</strong> to visualize chronological events.
            </li>
            <li>
              Visit <strong>Analytics</strong> for AI-driven case summaries.
            </li>
          </ul>
        </Card>
      </div>

      {/* Analytics summary */}
      <div className="col-12 col-lg-4">
        {error ? (
          <Card title="Case Insights">
            <div className="text-danger small">{error}</div>
          </Card>
        ) : analytics ? (
          <Card title="Case Insights">
            <p className="mb-2">
              <strong>Total Documents:</strong> {analytics.totalDocs}
            </p>
            <p className="mb-2">
              <strong>Risk Score:</strong> {analytics.riskScore}%
            </p>
            <p className="small text-muted mb-0">{analytics.summary}</p>
          </Card>
        ) : (
          <Card title="Case Insights">
            <div className="text-muted">Loading analytics...</div>
          </Card>
        )}
      </div>

      {/* Recent Activity */}
      <div className="col-12">
        <RecentActivity
          items={[
            {
              id: '1',
              title: 'Uploaded 12 PDFs',
              at: new Date().toISOString(),
              description: 'Contract bundle and email thread',
            },
            {
              id: '2',
              title: 'AI Summary Generated',
              at: new Date().toISOString(),
              description: 'Case risk score updated',
            },
          ]}
        />
      </div>
    </div>
  );
};

export default CaseDashboard;
