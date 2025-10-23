import React, { useState } from 'react';

interface Props {
  onApply: (filters: { types: string[]; dateFrom?: string; dateTo?: string }) => void;
}

const ALL_TYPES = ['contract', 'email', 'deposition', 'evidence', 'other'];

const SearchFilters: React.FC<Props> = ({ onApply }) => {
  const [types, setTypes] = useState<string[]>([]);
  const [dateFrom, setFrom] = useState<string>('');
  const [dateTo, setTo] = useState<string>('');

  const toggle = (t: string) =>
    setTypes((prev) => (prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]));

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="fw-semibold mb-2">Filters</div>
        <div className="mb-2">
          <div className="small text-muted mb-1">Document Types</div>
          <div className="d-flex flex-wrap gap-2">
            {ALL_TYPES.map(t => (
              <button
                key={t}
                className={`btn btn-sm ${types.includes(t) ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => toggle(t)}
                type="button"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="row g-2">
          <div className="col">
            <div className="small text-muted mb-1">From</div>
            <input type="date" className="form-control" value={dateFrom} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="col">
            <div className="small text-muted mb-1">To</div>
            <input type="date" className="form-control" value={dateTo} onChange={(e) => setTo(e.target.value)} />
          </div>
        </div>
        <div className="mt-3">
          <button className="btn btn-outline-secondary me-2" onClick={() => { setTypes([]); setFrom(''); setTo(''); }}>Reset</button>
          <button className="btn btn-primary" onClick={() => onApply({ types, dateFrom, dateTo })}>Apply</button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
