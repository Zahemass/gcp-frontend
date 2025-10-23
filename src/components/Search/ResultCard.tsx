import React from 'react';
import { SearchResult } from '../../types/search.types';
import { fmtDate, truncate } from '../../utils/helpers';

const ResultCard: React.FC<{ item: SearchResult; onOpen?: (r: SearchResult) => void }> = ({ item, onOpen }) => {
  return (
    <div className="card mb-2">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <div>
            <div className="fw-semibold">{item.title}</div>
            <small className="text-muted">
              {item.docType} • score {item.score.toFixed(2)} • {fmtDate(item.occurredAt)}
            </small>
          </div>
          {onOpen && (
            <button className="btn btn-sm btn-outline-primary" onClick={() => onOpen(item)}>Open</button>
          )}
        </div>
        <div className="text-muted mt-2">{truncate(item.snippet)}</div>
      </div>
    </div>
  );
};

export default ResultCard;
