import React, { useEffect, useState } from 'react';
import Card from '../components/shared/Card';
import { getAnalytics } from '../services/analytics.service';
import { AnalyticsData } from '../types/analytics.types';

/**
 * AnalyticsPage
 * --------------
 * Displays case-level analytics, insights, and trends (mock data).
 * Pulls data from analytics.service.ts (mock mode).
 */

const AnalyticsPage: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnalytics('1').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="container py-4">
        <Card title="Case Analytics">
          <div className="text-muted">Loading analytics...</div>
        </Card>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container py-4">
        <Card title="Case Analytics">
          <div className="text-danger">Failed to load analytics data.</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h4 className="mb-3">📈 Case Analytics Dashboard</h4>

      <div className="row g-3">
        <div className="col-md-3">
          <Card title="Total Documents">
            <h2>{data.totalDocs}</h2>
            <small className="text-muted">Uploaded and indexed</small>
          </Card>
        </div>
        <div className="col-md-3">
          <Card title="Average Delay">
            <h2>{data.avgDelayDays} days</h2>
            <small className="text-muted">From expected timeline</small>
          </Card>
        </div>
        <div className="col-md-3">
          <Card title="Risk Score">
            <h2 className={data.riskScore > 75 ? 'text-danger' : 'text-success'}>
              {data.riskScore}%
            </h2>
            <small className="text-muted">AI-evaluated case risk</small>
          </Card>
        </div>
        <div className="col-md-3">
          <Card title="Trend Summary">
            <h2>↑ {data.trends.slice(-1)[0].value}</h2>
            <small className="text-muted">Latest metric</small>
          </Card>
        </div>
      </div>

      <div className="row g-3 mt-3">
        <div className="col-12 col-lg-8">
          <Card title="Trend Overview">
            <ul className="list-unstyled mb-0">
              {data.trends.map((t, i) => (
                <li key={i} className="d-flex justify-content-between py-1 border-bottom">
                  <span>{t.label}</span>
                  <span className="fw-semibold">{t.value}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="col-12 col-lg-4">
          <Card title="AI Summary">
            <p className="mb-0">{data.summary}</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
