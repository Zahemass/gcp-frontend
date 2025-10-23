import React from 'react';
import Card from '../shared/Card';

const RiskScore: React.FC<{ score: number; explanation?: string }> = ({ score, explanation }) => {
  const pct = Math.min(100, Math.max(0, Math.round(score * 100)));
  const variant = pct >= 70 ? 'danger' : pct >= 40 ? 'warning' : 'success';

  return (
    <Card title="Risk Score">
      <div className="mb-2 fw-semibold">Overall Risk: {pct}%</div>
      <div className="progress" style={{ height: 12 }}>
        <div className={`progress-bar bg-${variant}`} role="progressbar" style={{ width: `${pct}%` }} />
      </div>
      {explanation && <div className="text-muted small mt-2">{explanation}</div>}
    </Card>
  );
};

export default RiskScore;
