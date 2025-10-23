import React, { useState } from 'react';
import Card from '../shared/Card';
import Button from '../shared/Button';

const BriefGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<string>('');

  const generate = async () => {
    setLoading(true);
    try {
      // Call your backend: POST /analysis/brief
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000'}/analysis/brief`, {
        method: 'POST',
      });
      const data = await res.json();
      setBrief(data?.brief || 'No brief generated.');
    } catch (e) {
      setBrief('Failed to generate brief.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Brief Builder" right={<Button onClick={generate} loading={loading}>Generate</Button>}>
      <pre className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>{brief || 'Click Generate to build an outline.'}</pre>
    </Card>
  );
};

export default BriefGenerator;
