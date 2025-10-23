import React from 'react';
import { DocumentMeta } from '../../types/document.types';
import DocumentCard from './DocumentCard';

const DocumentList: React.FC<{ docs: DocumentMeta[]; onOpen?: (id: string) => void }> = ({ docs, onOpen }) => (
  <div>
    {docs.map(d => <DocumentCard key={d.id} doc={d} onOpen={onOpen} />)}
    {docs.length === 0 && <div className="text-muted">No documents yet.</div>}
  </div>
);

export default DocumentList;
