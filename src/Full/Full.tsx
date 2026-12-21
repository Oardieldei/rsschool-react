import { Route, Routes, useSearchParams, useNavigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout/AppLayout';
import HomePage from './pages/HomePage/HomePage';
import CharactersPage from './pages/CharactersPage/CharactersPage';
import CharacterPage from './pages/CharactersPage/CharacterPage/CharacterPage';
import AboutPage from './pages/AboutPage/AboutPage';
import Error404Page from './pages/Error404Page/Error404Page';

import './Full.css';

const Full = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = searchParams.get('name') || '';

  const handleSearch = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      nextParams.set('name', value.trim());
    } else {
      nextParams.delete('name');
    }

    nextParams.set('page', '1');

    navigate({
      pathname: '/characters',
      search: nextParams.toString(),
    });
  };

  return (
    <Routes>
      <Route element={<AppLayout onSearch={handleSearch} initialSearchValue={searchQuery} />}>
        <Route path="/" element={<HomePage />} />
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
