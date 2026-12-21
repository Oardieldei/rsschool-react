import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getCatalogData } from '../../../api/catalogApi';
import type { CharactersList } from '../../../interfaces/CharactersList';
import CharactersPage from './CharactersPage';

vi.mock('../../../api/catalogApi', () => ({
  getCatalogData: vi.fn(),
}));

vi.mock('../../components/DigimonCard/DigimonCard', () => ({
  default: ({ name }: { name: string }) => <div>{name}</div>,
}));

const mockCatalogData = {
  content: [
    {
      id: 1,
      name: 'Agumon',
      href: '/digimon/1',
      image: 'https://example.com/agumon.png',
    },
    {
      id: 2,
      name: 'Gabumon',
      href: '/digimon/2',
      image: 'https://example.com/gabumon.png',
    },
  ],
  pageable: {
    currentPage: 0,
    elementsOnPage: 2,
    totalElements: 40,
    totalPages: 20,
    previousPage: '/api?page=0',
    nextPage: '/api?page=1',
  },
} satisfies CharactersList;

const LocationDisplay = () => {
  const location = useLocation();

  return (
    <div data-testid="location">
      {location.pathname}
      {location.search}
    </div>
  );
};

const renderPage = (initialEntry = '/characters') => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <CharactersPage />
      <LocationDisplay />
    </MemoryRouter>,
  );
};

describe('CharactersPage', () => {
  beforeEach(() => {
    vi.mocked(getCatalogData).mockReset();
    vi.mocked(getCatalogData).mockResolvedValue(mockCatalogData);
  });

  it('shows loading state while fetching', () => {
    vi.mocked(getCatalogData).mockReturnValue(new Promise<CharactersList>(() => {}));

    renderPage();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows error state when API request fails', async () => {
    vi.mocked(getCatalogData).mockRejectedValue(new Error('API error'));

    renderPage();

    expect(await screen.findByText('Error: API error')).toBeInTheDocument();
  });

  it('renders catalog cards after loading', async () => {
    renderPage();

    expect(await screen.findByText('Agumon')).toBeInTheDocument();
    expect(screen.getByText('Gabumon')).toBeInTheDocument();

    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('displays current page number', () => {
    renderPage('/characters?page=2');

    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('Next button changes page in URL', async () => {
    renderPage('/characters?page=1');

    await screen.findByText('Agumon');

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=2');
  });

  it('Prev button changes page in URL', async () => {
    renderPage('/characters?page=2');

    await screen.findByText('Agumon');

    fireEvent.click(screen.getByRole('button', { name: 'Prev' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1');
  });

  it('keeps page=1 in URL when going to the first page', async () => {
    renderPage('/characters?page=2');

    await screen.findByText('Agumon');

    fireEvent.click(screen.getByRole('button', { name: 'Prev' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1');
  });

  it('preserves search params in character detail links', async () => {
    renderPage('/characters?attribute=virus&level=child&page=2&name=Agumon&exact=true');

    const link = await screen.findByRole('link', { name: 'Agumon' });

    expect(link).toHaveAttribute(
      'href',
      '/characters/1?attribute=virus&level=child&page=2&name=Agumon&exact=true',
    );
  });
});
