import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useFilterOptions } from '../../../hooks/useFilterOptions';
import FiltersElem from './FiltersElem';

vi.mock('../../../hooks/useFilterOptions', () => ({
  useFilterOptions: vi.fn(),
}));

const mockOptions = {
  attribute: ['virus', 'data'],
  level: ['child', 'adult'],
  xAntibody: ['true', 'false'],
};

const LocationDisplay = () => {
  const location = useLocation();

  return (
    <div data-testid="location">
      {location.pathname}
      {location.search}
    </div>
  );
};

const renderFilters = (initialEntry = '/characters') => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <FiltersElem />
      <LocationDisplay />
    </MemoryRouter>,
  );
};

describe('FiltersElem', () => {
  beforeEach(() => {
    vi.mocked(useFilterOptions).mockReturnValue({
      options: mockOptions,
      isLoading: false,
    });
  });

  it('renders all filters', () => {
    renderFilters();

    expect(screen.getByRole('combobox', { name: 'Attribute' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Level' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'X-Antibody' })).toBeInTheDocument();
  });

  it('renders filter options', () => {
    renderFilters();

    expect(screen.getByRole('option', { name: 'All Attributes' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Virus' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Data' })).toBeInTheDocument();

    expect(screen.getByRole('option', { name: 'All Levels' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Child' })).toBeInTheDocument();

    expect(screen.getByRole('option', { name: 'Yes' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'No' })).toBeInTheDocument();
  });

  it('sets filter values from URL search params', () => {
    renderFilters('/characters?attribute=virus&level=child&xAntibody=true');

    expect(screen.getByRole('combobox', { name: 'Attribute' })).toHaveValue('virus');
    expect(screen.getByRole('combobox', { name: 'Level' })).toHaveValue('child');
    expect(screen.getByRole('combobox', { name: 'X-Antibody' })).toHaveValue('true');
  });

  it('updates URL when a filter changes', () => {
    renderFilters('/characters?attribute=virus&level=child&page=5');

    fireEvent.change(screen.getByRole('combobox', { name: 'Attribute' }), {
      target: { value: 'data' },
    });

    expect(screen.getByTestId('location')).toHaveTextContent(
      '/characters?attribute=data&level=child&page=0',
    );
  });

  it('removes filter from URL when empty value is selected', () => {
    renderFilters('/characters?attribute=virus&level=child&page=5');

    fireEvent.change(screen.getByRole('combobox', { name: 'Attribute' }), {
      target: { value: '' },
    });

    expect(screen.getByTestId('location')).toHaveTextContent('/characters?level=child&page=0');
  });
});
