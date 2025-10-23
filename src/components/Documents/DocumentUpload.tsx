import React, { useRef, useState } from 'react';
import Button from '../shared/Button';
import { uploadDocument } from '../../services/document.service';

const DocumentUpload: React.FC<{ caseId: string; onUploaded: () => void }> = ({
  caseId,
  onUploaded,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const onPick = () => inputRef.current?.click();

  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setMessage(null);
    try {
      await uploadDocument(file, caseId);
      setMessage(`✅ Uploaded ${file.name}`);
      onUploaded(); // refresh document list
    } catch (err) {
      console.error('Upload failed', err);

      // ✅ Safely handle error type
      const errorMessage =
        err instanceof Error
          ? err.message
          : (typeof err === 'object' && err && 'message' in err
              ? (err as any).message
              : 'Try again.');

      setMessage(`❌ Upload failed. ${errorMessage}`);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="d-flex flex-column align-items-start gap-2">
      <input ref={inputRef} type="file" className="d-none" onChange={onChange} />
      <Button onClick={onPick} loading={loading}>
        {loading ? 'Uploading...' : 'Upload Document'}
      </Button>
      <small className="text-muted">PDF, DOCX, PNG, JPG supported</small>
      {message && <small className="mt-1 text-success">{message}</small>}
    </div>
  );
};

export default DocumentUpload;
