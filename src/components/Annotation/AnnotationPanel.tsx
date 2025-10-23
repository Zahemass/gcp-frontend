    import React, { useState } from 'react';

const AnnotationPanel: React.FC = () => {
  const [annotations, setAnnotations] = useState<string[]>([]);

  const addTag = () => {
    const tag = prompt('Enter annotation tag:');
    if (tag) setAnnotations((prev) => [...prev, tag]);
  };

  return (
    <div>
      <h5>Annotations</h5>
      <button className="btn btn-sm btn-outline-primary mb-2" onClick={addTag}>
        + Add Tag
      </button>
      <ul>
        {annotations.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>
    </div>
  );
};

export default AnnotationPanel;
