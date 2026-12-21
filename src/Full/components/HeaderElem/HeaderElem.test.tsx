import { render, screen } from '@testing-library/react';
import HeaderElem from './HeaderElem';
import { MemoryRouter } from 'react-router-dom';

describe('HeaderElem', () => {
  it('renders logo image', () => {
    render(
      <MemoryRouter>
        <HeaderElem />
      </MemoryRouter>,
    );

    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('renders logo text', () => {
    render(
      <MemoryRouter>
        <HeaderElem />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading')).toBeInTheDocument();
  });

  it('renders navigation', () => {
    render(
      <MemoryRouter>
        <HeaderElem />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});
