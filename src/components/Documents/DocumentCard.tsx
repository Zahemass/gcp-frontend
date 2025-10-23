import React from 'react';
import { DocumentMeta } from '../../types/document.types';
import { bytesFromKB, fmtDate, truncate } from '../../utils/helpers';

const DocumentCard: React.FC<{ doc: DocumentMeta; onOpen?: (id: string) => void }> = ({ doc, onOpen }) => (
  <div className="card mb-2">
    <div className="card-body d-flex justify-content-between">
      <div>
        <div className="fw-semibold">{doc.name}</div>
        <small className="text-muted">
          {doc.type} • {Math.round(bytesFromKB(doc.sizeKB) / 1024)} KB • {fmtDate(doc.uploadedAt)} • {doc.author || 'Unknown'}
        </small>
        {doc.snippet && <div className="text-muted mt-2">{truncate(doc.snippet)}</div>}
      </div>
      {onOpen && <button className="btn btn-sm btn-outline-primary" onClick={() => onOpen(doc.id)}>Open</button>}
    </div>
  </div>
);

export default DocumentCard;
