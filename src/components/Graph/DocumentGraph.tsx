import React, { useEffect, useState } from 'react';
import { getDocumentGraph } from '../../services/graph.service';
import { DocumentGraphData } from '../../types/graph.types';

const DocumentGraph: React.FC<{ caseId: string }> = ({ caseId }) => {
  const [graph, setGraph] = useState<DocumentGraphData | null>(null);

  useEffect(() => {
    getDocumentGraph(caseId).then(setGraph);
  }, [caseId]);

  if (!graph) return <div className="text-muted">Loading graph…</div>;

  return (
    <div>
      <h5>Document Relationship Graph</h5>
      <ul>
        {graph.edges.map((e, i) => (
          <li key={i}>
            {graph.nodes.find(n => n.id === e.source)?.label} → 
            {graph.nodes.find(n => n.id === e.target)?.label} ({e.relation})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentGraph;
