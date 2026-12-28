import { describe, expect, it } from 'vitest';
import { productsReducer } from './productsSlice';
import { fetchProducts } from './productsThunk';
import type { Product } from './productsSlice';

const products: Product[] = [
  {
    id: 1,
    title: 'Test product',
    price: 19.99,
    description: 'Test description',
    category: 'electronics',
    image: 'test.jpg',
  },
];

describe('productsSlice', () => {
  it('returns initial state', () => {
    expect(productsReducer(undefined, { type: 'unknown' })).toEqual({
      items: [],
      isLoading: false,
      error: null,
    });
  });

  it('sets loading state when request starts', () => {
    const state = productsReducer(undefined, fetchProducts.pending('request-1', undefined));

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('saves products when request succeeds', () => {
    const state = productsReducer(
      undefined,
      fetchProducts.fulfilled(products, 'request-1', undefined),
    );

    expect(state.items).toEqual(products);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('saves error when request fails', () => {
    const state = productsReducer(
      undefined,
      fetchProducts.rejected(new Error('Network error'), 'request-1', undefined),
    );

    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Network error');
  });
});
