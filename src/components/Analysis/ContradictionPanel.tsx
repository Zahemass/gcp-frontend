import React from 'react';
import Card from '../shared/Card';

type Contradiction = {
  id: string;
  claim: string;
  sourceA: string;
  sourceB: string;
  verdict: 'conflict' | 'match' | 'inconclusive';
};

const badge = (v: Contradiction['verdict']) =>
  v === 'conflict' ? 'danger' : v === 'match' ? 'success' : 'secondary';

const ContradictionPanel: React.FC<{ items: Contradiction[] }> = ({ items }) => (
  <Card title="Contradiction Hunter">
    <ul className="list-group list-group-flush">
      {items.map(x => (
        <li key={x.id} className="list-group-item">
          <div className="d-flex justify-content-between align-items-start">
            <div className="me-3">
              <div className="fw-semibold">{x.claim}</div>
              <div className="small text-muted">A: {x.sourceA}</div>
              <div className="small text-muted">B: {x.sourceB}</div>
            </div>
            <span className={`badge text-bg-${badge(x.verdict)}`}>{x.verdict}</span>
          </div>
        </li>
      ))}
      {items.length === 0 && <li className="list-group-item text-muted">No contradictions found.</li>}
    </ul>
  </Card>
);

export default ContradictionPanel;
