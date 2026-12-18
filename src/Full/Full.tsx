import { Route, Routes, useSearchParams } from 'react-router-dom';
import AppLayout from './layouts/AppLayout/AppLayout';
import HomePage from './pages/HomePage/HomePage';
import CharactersPage from './pages/CharactersPage/CharactersPage';
import CharacterPage from './pages/CharactersPage/CharacterPage/CharacterPage';
import AboutPage from './pages/AboutPage/AboutPage';
import Error404Page from './pages/Error404Page/Error404Page';
import { useState } from 'react';

const Full = () => {
  const [query, setQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const getSearchValue = (value: string) => {
    setQuery(value);
    setSearchParams({
      search: value,
      page: '0',
    });
  };

  const getSearchValueParam = (): string => {
    if (searchParams.get('search')) return String(searchParams.get('search'));
    return '';
  };

  return (
    <Routes>
      <Route
        element={<AppLayout onSearch={getSearchValue} updateSearchInput={getSearchValueParam} />}
      >
        <Route path="/" element={<HomePage searchText={query} />} />
        <Route path="/characters" element={<CharactersPage />}>
          <Route path=":characterId" element={<CharacterPage />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Error404Page />} />
      </Route>
    </Routes>
  );
};

export default Full;
