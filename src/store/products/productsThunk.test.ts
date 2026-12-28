import { beforeEach, describe, expect, it, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { getProducts } from '../../api/productApi';
import { fetchProducts } from './productsThunk';
import { productsReducer } from './productsSlice';
import type { Product } from './productsSlice';

vi.mock('../../api/productApi', () => ({
  getProducts: vi.fn(),
}));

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

const createTestStore = () => {
  return configureStore({
    reducer: {
      products: productsReducer,
    },
  });
};

describe('productsThunk', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('fetches products successfully', async () => {
    vi.mocked(getProducts).mockResolvedValue(products);

    const testStore = createTestStore();

    const result = await testStore.dispatch(fetchProducts());

    expect(getProducts).toHaveBeenCalledTimes(1);
    expect(result.type).toBe(fetchProducts.fulfilled.type);
    expect(testStore.getState().products.items).toEqual(products);
    expect(testStore.getState().products.isLoading).toBe(false);
  });

  it('handles API error', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('Network error'));

    const testStore = createTestStore();

    const result = await testStore.dispatch(fetchProducts());

    expect(result.type).toBe(fetchProducts.rejected.type);
    expect(testStore.getState().products.error).toBe('Network error');
    expect(testStore.getState().products.isLoading).toBe(false);
  });
});
