import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Filters } from './Filters';

vi.mock('./FilterItem/FilterItem', () => ({
  FilterItem: ({
    value,
    changeFilter,
  }: {
    value: string;
    changeFilter: (value: string) => () => void;
  }) => <button onClick={changeFilter(value)}>{value}</button>,
}));

const LocationDisplay = () => {
  const location = useLocation();

  return (
    <div data-testid="location">
      {location.pathname}
      {location.search}
    </div>
  );
};

describe('Filters', () => {
  it('renders all categories', () => {
    render(
      <MemoryRouter>
        <Filters categories={['all', 'electronics', 'books']} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'all' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'electronics' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'books' })).toBeInTheDocument();
  });

  it('changes filter and resets page to 1', () => {
    render(
      <MemoryRouter initialEntries={['/?page=3']}>
        <Filters categories={['all', 'electronics']} />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'electronics' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/?page=1&filter=electronics');
  });

  it('removes filter when all category is selected', () => {
    render(
      <MemoryRouter initialEntries={['/?page=4&filter=books']}>
        <Filters categories={['all', 'books']} />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'all' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/?page=1');
  });
});
