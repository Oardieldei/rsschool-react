import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useCartRestore } from './useCartRestore';
import { updateCart } from '../store/cart/cartSlice';

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(),
}));

vi.mock('../store/hooks', () => ({
  useAppDispatch: () => mocks.dispatch,
}));

describe('useCartRestore', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('returns ready when localStorage is empty', async () => {
    const { result } = renderHook(() => useCartRestore());

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    expect(mocks.dispatch).not.toHaveBeenCalled();
  });

  it('restores cart when localStorage contains valid data', async () => {
    const cartItems = [
      {
        id: 1,
        quantity: 2,
      },
    ];

    localStorage.setItem('productCart', JSON.stringify(cartItems));

    const { result } = renderHook(() => useCartRestore());

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    expect(mocks.dispatch).toHaveBeenCalledWith(updateCart(cartItems));
  });

  it('does not restore cart when data has invalid structure', async () => {
    localStorage.setItem('productCart', JSON.stringify([{ id: 'wrong', quantity: 2 }]));

    const { result } = renderHook(() => useCartRestore());

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    expect(mocks.dispatch).not.toHaveBeenCalled();
  });

  it('handles corrupted JSON', async () => {
    localStorage.setItem('productCart', '{invalid json');

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useCartRestore());

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    expect(consoleError).toHaveBeenCalledWith('JSON в local storage был поврежден.');

    expect(mocks.dispatch).not.toHaveBeenCalled();

    consoleError.mockRestore();
  });
});
