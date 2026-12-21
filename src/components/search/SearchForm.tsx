import { useState, type FormEvent } from 'react';

interface SearchFormProps {
  initialValue: string;
  onSearch: (query: string) => void;
}

export const SearchForm = ({ initialValue, onSearch }: SearchFormProps) => {
  const [value, setValue] = useState(initialValue);
  const [previousValue, setPreviousValue] = useState(initialValue);

  if (initialValue !== previousValue) {
    setPreviousValue(initialValue);
    setValue(initialValue);
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = (value ?? '').trim();
    onSearch(query);
  };
  return (
    <section className="hero">
      <h1 className="hero__title">
        Find any character, <span className="accent">in any dimension</span>
      </h1>
      <form className="search" onSubmit={handleSubmit}>
        <input
          className="search__input"
          type="search"
          aria-label="Search characters"
          placeholder="Search by name — Rick, Morty, Summer…"
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
        <button type="submit" className="btn btn--primary">
          Search
        </button>
      </form>
    </section>
  );
};
