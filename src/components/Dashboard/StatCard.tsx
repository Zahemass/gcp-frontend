import React from 'react';
import Card from '../shared/Card';

const StatCard: React.FC<{ title: string; value: string; sub?: string }> = ({ title, value, sub }) => (
  <Card>
    <div className="d-flex flex-column">
      <div className="text-muted small">{title}</div>
      <div className="display-6 fw-bold">{value}</div>
      {sub && <div className="small text-muted">{sub}</div>}
    </div>
  </Card>
);

export default StatCard;
