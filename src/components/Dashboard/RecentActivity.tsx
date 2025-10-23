import React from 'react';
import Card from '../shared/Card';
import { fmtDate, truncate } from '../../utils/helpers';

type Activity = { id: string; title: string; at: string; description: string };

const RecentActivity: React.FC<{ items: Activity[] }> = ({ items }) => (
  <Card title="Recent Activity">
    <ul className="list-group list-group-flush">
      {items.map(a => (
        <li key={a.id} className="list-group-item d-flex flex-column">
          <div className="fw-semibold">{a.title}</div>
          <small className="text-muted">{fmtDate(a.at)}</small>
          <div className="text-muted">{truncate(a.description)}</div>
        </li>
      ))}
      {items.length === 0 && <li className="list-group-item text-muted">No activity.</li>}
    </ul>
  </Card>
);

export default RecentActivity;
