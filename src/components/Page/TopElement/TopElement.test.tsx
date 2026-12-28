import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TopElement } from './TopElement';

vi.mock('./Logo/Logo', () => ({
  Logo: () => <div>Logo</div>,
}));

vi.mock('./CartSummaryTheme/CartSummaryTheme', () => ({
  CartSummaryTheme: () => <div>Cart summary and theme</div>,
}));

describe('TopElement', () => {
  it('renders Logo and CartSummaryTheme', () => {
    render(<TopElement />);

    expect(screen.getByText('Logo')).toBeInTheDocument();
    expect(screen.getByText('Cart summary and theme')).toBeInTheDocument();
  });
});
