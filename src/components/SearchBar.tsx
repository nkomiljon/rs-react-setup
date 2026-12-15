import { useState, type FormEvent } from 'react';
import { type Units } from '../types/Units';
import { SearchBarInput } from './SearchBarInput';
import { SearchBarSelect } from './SearchBarSelect';

export interface SearchBarProps {
  unitValue: Units;
  onSearch: (city: string) => void;
  onUnitsChange: (unit: Units) => void;
  isLoading: boolean;
}

export const SearchBar = ({ unitValue, onSearch, onUnitsChange, isLoading }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const trimmed = query.trim();

  const onChange = (value: string) => {
    setQuery(value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed || isLoading) return;
    onSearch(trimmed);
  };

  return (
    <div className="search-bar">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-bar-container">
          <SearchBarInput query={query} onChangeQuery={onChange} />
          <SearchBarSelect unitValue={unitValue} onUnitsChange={onUnitsChange} />
          <button className="search-button" type="submit" disabled={!trimmed || isLoading}>
            {isLoading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </form>
    </div>
  );
};
