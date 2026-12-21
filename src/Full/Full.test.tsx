import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import Full from './Full';
import useCatalog from '../hooks/useCatalog';
import useCharacter from '../hooks/useCharacter';
import { useFilterOptions } from '../hooks/useFilterOptions';
import type { CharactersList } from '../interfaces/CharactersList';
import type { Character } from '../interfaces/Character';

vi.mock('../hooks/useCatalog', () => ({
  default: vi.fn(),
}));

vi.mock('../hooks/useCharacter', () => ({
  default: vi.fn(),
}));

vi.mock('../hooks/useFilterOptions', () => ({
  useFilterOptions: vi.fn(),
}));

const mockCatalog: CharactersList = {
  content: [
    {
      id: 1,
      name: 'Agumon',
      href: '/digimon/1',
      image: 'https://example.com/agumon.png',
    },
  ],
  pageable: {
    currentPage: 0,
    elementsOnPage: 1,
    totalElements: 1,
    totalPages: 1,
    previousPage: '',
    nextPage: '',
  },
};

const mockCharacter: Character = {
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
};

const LocationDisplay = () => {
  const { pathname, search } = useLocation();

  return <div data-testid="location">{pathname + search}</div>;
};

const renderFull = (initialEntry = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Full />
      <LocationDisplay />
    </MemoryRouter>,
  );
};

describe('Full routing', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(useCatalog).mockReturnValue({
      info: mockCatalog,
      isLoading: false,
      error: null,
    });

    vi.mocked(useCharacter).mockReturnValue({
      info: mockCharacter,
      isLoading: false,
      error: null,
    });

    vi.mocked(useFilterOptions).mockReturnValue({
      options: {
        attribute: [],
        level: [],
        xAntibody: ['true', 'false'],
      },
      isLoading: false,
    });
  });

  it('navigates to About page', async () => {
    const user = userEvent.setup();

    renderFull('/');

    await user.click(screen.getByRole('link', { name: 'About' }));

    expect(screen.getByText(/finally learning React/i)).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/about');
  });

  it('opens character details through nested route', async () => {
    const user = userEvent.setup();

    renderFull('/characters?page=1');

    await user.click(screen.getByRole('link', { name: /Agumon/i }));

    expect(await screen.findByText('Agumon (2020)')).toBeInTheDocument();

    expect(screen.getByText('Digimons')).toBeInTheDocument();

    expect(screen.getByTestId('location')).toHaveTextContent('/characters/1?page=1');

    expect(useCharacter).toHaveBeenCalledWith('1');
  });

  it('renders 404 page for unknown route and navigates back to catalog', async () => {
    const user = userEvent.setup();

    renderFull('/unknown-route');

    expect(screen.getByText('404')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Go to Catalog' }));

    expect(screen.getByText('Digimons')).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1');
  });
});
