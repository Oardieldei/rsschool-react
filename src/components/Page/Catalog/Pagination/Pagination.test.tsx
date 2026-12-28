import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('renders correct number of page buttons', () => {
    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Pagination pages={3} changePage={vi.fn()} />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('disables current page button', () => {
    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <Pagination pages={3} changePage={vi.fn()} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: '2' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '1' })).toBeEnabled();
    expect(screen.getByRole('button', { name: '3' })).toBeEnabled();
  });

  it('calls changePage when another page is clicked', () => {
    const changePage = vi.fn();

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Pagination pages={3} changePage={changePage} />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: '3' }));

    expect(changePage).toHaveBeenCalledTimes(1);
    expect(changePage).toHaveBeenCalledWith(3);
  });
});
