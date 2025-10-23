import React from 'react';
import { SearchResponse } from '../../types/search.types';
import ResultCard from './ResultCard';

const SearchResults: React.FC<{
  data?: SearchResponse | null;
  onOpen?: (id: string) => void;
}> = ({ data, onOpen }) => {
  if (!data) return null;
  return (
    <div>
      <div className="small text-muted mb-2">{data.total} results</div>
      {data.results.map(r => (
        <ResultCard key={r.id} item={r} onOpen={() => onOpen?.(r.documentId)} />
      ))}
      {data.results.length === 0 && <div className="text-muted">No results.</div>}
    </div>
  );
};

export default SearchResults;
