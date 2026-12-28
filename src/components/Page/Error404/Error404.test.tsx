import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Error404 } from './Error404';

const LocationDisplay = () => {
  const location = useLocation();

  return <span data-testid="location">{location.pathname}</span>;
};

describe('Error404', () => {
  it('renders error message', () => {
    render(
      <MemoryRouter>
        <Error404 />
      </MemoryRouter>,
    );

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(
      screen.getByText('There is no page with this URL. Please, go to the main page.'),
    ).toBeInTheDocument();
  });

  it('navigates to home page when Go Home is clicked', () => {
    render(
      <MemoryRouter initialEntries={['/unknown']}>
        <Error404 />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Go Home' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/');
  });
});
