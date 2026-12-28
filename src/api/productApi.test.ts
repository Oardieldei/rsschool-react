import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Product } from '../store/products/productsSlice';
import { getProducts } from './productApi';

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

const fetchMock = vi.fn();

describe('getProducts', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns products when request is successful', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(products),
    });

    const result = await getProducts();

    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products');
    expect(result).toEqual(products);
  });

  it('throws an error when response is not ok', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
    });

    await expect(getProducts()).rejects.toThrow('Product getting failed');
  });

  it('throws an error when fetch fails', async () => {
    const error = new Error('Network error');

    fetchMock.mockRejectedValue(error);

    await expect(getProducts()).rejects.toThrow('Network error');
  });
});
