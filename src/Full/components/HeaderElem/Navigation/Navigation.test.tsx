import { render, screen } from '@testing-library/react';
import Navigation from './Navigation';
import { MemoryRouter } from 'react-router-dom';

describe('Navigation', () => {
  it('renders Home link', () => {
    render(
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  it('renders Catalog link', () => {
    render(
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });

  it('renders About link', () => {
    render(
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
  });

  it('renders correct links', () => {
    render(
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>,
    );

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveAttribute('href', '/');
    expect(links[1]).toHaveAttribute('href', '/characters');
    expect(links[2]).toHaveAttribute('href', '/about');
  });
});
