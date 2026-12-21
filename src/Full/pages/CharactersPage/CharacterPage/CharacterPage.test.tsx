import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getCharacter } from '../../../../api/characterApi';
import type { Character } from '../../../../interfaces/Character';
import CharacterPage from './CharacterPage';

vi.mock('../../../../api/characterApi', () => ({
  getCharacter: vi.fn(),
}));

vi.mock('../../../components/CharacterSubInfo/CharacterSubInfo', () => ({
  default: () => null,
}));

vi.mock('../../../components/DigimonDescriptionElem/DigimonDescriptionElem', () => ({
  default: () => null,
}));

const mockCharacter = {
  id: 1,
  name: 'Agumon',
  xAntibody: false,
  images: [
    {
      href: 'https://example.com/agumon.png',
      transparent: false,
    },
  ],
  levels: [],
  types: [],
  attributes: [],
  fields: [],
  releaseDate: '2020',
  descriptions: [],
  skills: [],
  priorEvolutions: [],
  nextEvolutions: [],
} satisfies Character;

const LocationDisplay = () => {
  const location = useLocation();

  return (
    <div data-testid="location">
      {location.pathname}
      {location.search}
    </div>
  );
};

const renderPage = (initialEntry = '/characters/1') => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters/:characterId" element={<CharacterPage />} />
      </Routes>
      <LocationDisplay />
    </MemoryRouter>,
  );
};

describe('CharacterPage', () => {
  beforeEach(() => {
    vi.mocked(getCharacter).mockReset();
    vi.mocked(getCharacter).mockResolvedValue(mockCharacter);
  });

  it('shows loading state while fetching', () => {
    vi.mocked(getCharacter).mockReturnValue(new Promise<Character>(() => {}));

    renderPage();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows error state when API request fails', async () => {
    vi.mocked(getCharacter).mockRejectedValue(new Error('API error'));

    renderPage();

    expect(await screen.findByText('Error: API error')).toBeInTheDocument();
  });

  it('renders character data after loading', async () => {
    renderPage();

    expect(await screen.findByText('Agumon (2020)')).toBeInTheDocument();

    expect(screen.getByRole('img', { name: 'Digimon Agumon' })).toHaveAttribute(
      'src',
      'https://example.com/agumon.png',
    );
  });

  it('navigates to characters page when close button is clicked', () => {
    vi.mocked(getCharacter).mockReturnValue(new Promise<Character>(() => {}));

    renderPage('/characters/1?attribute=virus&level=child&page=2');

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByTestId('location')).toHaveTextContent(
      '/characters?attribute=virus&level=child&page=2',
    );
  });
});
