import React, { useEffect, useState } from 'react';
import { getAnalytics } from '../../services/analytics.service';
import { AnalyticsData } from '../../types/analytics.types';

const AnalyticsDashboard: React.FC<{ caseId: string }> = ({ caseId }) => {
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    getAnalytics(caseId).then(setData);
  }, [caseId]);

  if (!data) return <div className="text-muted">Loading analytics…</div>;

  return (
    <div>
      <h5>Case Analytics</h5>
      <div className="row">
        <div className="col-md-3"><strong>Total Docs:</strong> {data.totalDocs}</div>
        <div className="col-md-3"><strong>Avg Delay:</strong> {data.avgDelayDays} days</div>
        <div className="col-md-3"><strong>Risk Score:</strong> {data.riskScore}%</div>
      </div>
      <hr />
      <p>{data.summary}</p>
    </div>
  );
};

export default AnalyticsDashboard;
