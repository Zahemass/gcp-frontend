import React, { useState } from 'react';
import Button from '../shared/Button';

/**
 * SearchBar Component
 * --------------------
 * A reusable search input with a button.
 * Props:
 *  - onSearch: (q: string) => void  → called when user searches
 *  - initial?: string               → optional default text
 */
interface Props {
  onSearch: (query: string) => void;
  initial?: string;
}

const SearchBar: React.FC<Props> = ({ onSearch, initial = '' }) => {
  const [query, setQuery] = useState(initial);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form className="input-group" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control"
        placeholder='Ask anything, e.g. "delivery delay emails in March"'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchBar;
