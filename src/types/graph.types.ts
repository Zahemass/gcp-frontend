export interface GraphNode {
  id: string;
  label: string;
  type: 'contract' | 'email' | 'evidence';
}

export interface GraphEdge {
  source: string;
  target: string;
  relation: 'refers' | 'supports' | 'contradicts';
}

export interface DocumentGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
