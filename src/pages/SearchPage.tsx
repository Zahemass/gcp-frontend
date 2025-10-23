//src/components/pages/SearchPage.tsx
import React, { useState } from 'react';
import SearchBar from '../components/Search/SearchBar';
import SearchResults from '../components/Search/SearchResults';
import { useSearch } from '../hooks/useSearch';

const PAGE_SIZE_DEFAULT = 10;

const SearchPage: React.FC = () => {
  const [q, setQ] = useState('');
  const { results, loading, run } = useSearch();

  const onSearch = (text: string) => {
    setQ(text);
    run(text);
  };

  const onApply = (filters: any) => {
    run(q);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12 col-lg-9">
          <SearchBar onSearch={onSearch} initial={q} />
          <div className="mt-3">
            {loading ? (
              <div className="text-muted">Searching…</div>
            ) : results ? (
              <SearchResults
                data={results}
                onOpen={(id) => console.log('open doc', id)}
              />
            ) : (
              <div className="text-muted">No results yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
