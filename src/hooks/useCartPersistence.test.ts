import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useCartPersistence } from './useCartPersistence';

const mocks = vi.hoisted(() => ({
  cartItems: [
    {
      id: 1,
      quantity: 2,
    },
  ],
}));

vi.mock('../store/hooks', () => ({
  useAppSelector: () => ({
    items: mocks.cartItems,
  }),
}));

describe('useCartPersistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('does not save cart when isReady is false', () => {
    renderHook(() => useCartPersistence(false));

    expect(localStorage.getItem('productCart')).toBeNull();
  });

  it('saves cart when isReady is true', () => {
    renderHook(() => useCartPersistence(true));

    expect(localStorage.getItem('productCart')).toBe(JSON.stringify(mocks.cartItems));
  });

  it('updates localStorage when cart changes', () => {
    const { rerender } = renderHook(() => useCartPersistence(true));

    mocks.cartItems = [{ id: 1, quantity: 3 }];

    rerender();

    expect(localStorage.getItem('productCart')).toBe(JSON.stringify(mocks.cartItems));
  });
});
