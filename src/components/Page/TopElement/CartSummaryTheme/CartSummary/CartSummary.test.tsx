import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { CartSummary } from './CartSummary';

const mocks = vi.hoisted(() => ({
  selectorCall: 0,
  selectorResults: [3, 59.97],
}));

vi.mock('../../../../../store/hooks', () => ({
  useAppSelector: () => {
    const result = mocks.selectorResults[mocks.selectorCall];
    mocks.selectorCall += 1;

    return result;
  },
}));

const LocationDisplay = () => {
  const location = useLocation();

  return <span data-testid="location">{location.pathname}</span>;
};

describe('CartSummary', () => {
  beforeEach(() => {
    mocks.selectorCall = 0;
  });

  it('renders total items and total price', () => {
    render(
      <MemoryRouter>
        <CartSummary />
      </MemoryRouter>,
    );

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('$59.97')).toBeInTheDocument();
  });

  it('navigates to cart when Cart button is clicked', () => {
    render(
      <MemoryRouter>
        <CartSummary />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Cart' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/cart');
  });
});
