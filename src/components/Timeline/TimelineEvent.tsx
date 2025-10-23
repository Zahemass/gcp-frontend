import React from 'react';
import { fmtDate } from '../../utils/helpers';

interface Props {
  title: string;
  when?: string;
  meta?: string;
  type?: 'contract' | 'email' | 'evidence' | 'other';
}

const typeColors: Record<string, string> = {
  contract: '#0d6efd',
  email: '#198754',
  evidence: '#dc3545',
  other: '#6c757d',
};

const TimelineEvent: React.FC<Props> = ({ title, when, meta, type = 'other' }) => {
  return (
    <div className="d-flex">
      {/* Dot + line */}
      <div className="d-flex flex-column align-items-center me-3">
        <div
          className="rounded-circle"
          style={{ width: 10, height: 10, backgroundColor: typeColors[type] }}
        />
        <div
          style={{
            flex: 1,
            width: 2,
            backgroundColor: 'rgba(0,0,0,0.1)',
            minHeight: 20,
          }}
        />
      </div>

      {/* Event content */}
      <div className="pb-3">
        <div className="fw-semibold">{title}</div>
        <small className="text-muted">
          {fmtDate(when)} {meta ? `• ${meta}` : ''}
        </small>
      </div>
    </div>
  );
};

export default TimelineEvent;
