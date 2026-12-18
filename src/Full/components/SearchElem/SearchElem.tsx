import { useState, type SubmitEvent, type ChangeEvent } from 'react';
import Button from '../Button/Button';

interface SearchProps {
  onSearch?: (query: string) => void;
  updateSearchInput: () => string;
}

const SearchElem = ({ onSearch, updateSearchInput }: SearchProps) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (onSearch) {
      onSearch(query);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const searchValue = updateSearchInput();

  return (
    <form className="search_form" onSubmit={handleSubmit}>
      <input
        className="search__input"
        id="search-input"
        placeholder="Search something..."
        autoComplete="off"
        type="search"
        value={searchValue}
        onChange={handleChange}
      />
      <Button className="search__button" type="submit">
        🔍
      </Button>
    </form>
  );
};

export default SearchElem;
