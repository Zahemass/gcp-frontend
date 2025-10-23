import React, { useEffect, useState } from 'react';
import Modal from '../shared/Modal';
import Loader from '../shared/Loader';
import { getDocumentUrl } from '../../services/document.service';

const DocumentViewer: React.FC<{ docId?: string | null; onClose: () => void }> = ({ docId, onClose }) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!docId) return;
      setUrl(null);
      const u = await getDocumentUrl(docId);
      setUrl(u);
    })();
  }, [docId]);

  return (
    <Modal title="Document Viewer" show={!!docId} onClose={onClose}>
      {!url ? (
        <Loader text="Fetching preview..." />
      ) : (
        <iframe title="doc" src={url} style={{ width: '100%', height: '70vh', border: 0 }} />
      )}
    </Modal>
  );
};

export default DocumentViewer;
