import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Theme } from './Theme';

const mocks = vi.hoisted(() => ({
  toggleTheme: vi.fn(),
}));

vi.mock('../../../../../hooks/useTheme', () => ({
  useTheme: () => ({
    toggleTheme: mocks.toggleTheme,
  }),
}));

describe('Theme', () => {
  it('calls toggleTheme when button is clicked', () => {
    render(<Theme />);

    fireEvent.click(screen.getByRole('button', { name: 'Theme' }));

    expect(mocks.toggleTheme).toHaveBeenCalledTimes(1);
  });
});
