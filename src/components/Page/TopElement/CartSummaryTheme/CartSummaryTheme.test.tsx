import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CartSummaryTheme } from './CartSummaryTheme';

vi.mock('./CartSummary/CartSummary', () => ({
  CartSummary: () => <div>Cart summary</div>,
}));

vi.mock('./Theme/Theme', () => ({
  Theme: () => <div>Theme</div>,
}));

describe('CartSummaryTheme', () => {
  it('renders CartSummary and Theme', () => {
    render(<CartSummaryTheme />);

    expect(screen.getByText('Cart summary')).toBeInTheDocument();
    expect(screen.getByText('Theme')).toBeInTheDocument();
  });
});
