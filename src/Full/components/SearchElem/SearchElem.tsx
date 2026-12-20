import { useState, type SubmitEvent, type ChangeEvent } from 'react';
import Button from '../Button/Button';

import './SearchElem.css';

interface SearchProps {
  onSearch?: (query: string) => void;
  initialValue?: string;
}

const SearchElem = ({ onSearch, initialValue = '' }: SearchProps) => {
  const [query, setQuery] = useState(initialValue);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(query);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  return (
    <form className="search_form" onSubmit={handleSubmit}>
      <input
        className="search__input"
        id="search-input"
        placeholder="Search something..."
        autoComplete="off"
        type="search"
        value={query}
        onChange={handleChange}
      />
      <Button className="search__button" type="submit">
        🔍
      </Button>
    </form>
  );
};

export default SearchElem;
