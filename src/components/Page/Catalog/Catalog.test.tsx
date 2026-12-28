import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useSearchParams } from 'react-router-dom';
import { Catalog } from './Catalog';
import type { Product } from '../../../store/products/productsSlice';

type ProductsState = {
  items: Product[];
  isLoading: boolean;
  error: string | null;
};

const mocks = vi.hoisted(() => {
  const productsState: ProductsState = {
    items: [],
    isLoading: false,
    error: null,
  };

  return { productsState };
});

vi.mock('../../../store/hooks', () => ({
  useAppSelector: () => mocks.productsState,
}));

vi.mock('./Filters/Filters', () => ({
  Filters: ({ categories }: { categories: string[] }) => (
    <div data-testid="categories">{categories.join(', ')}</div>
  ),
}));

vi.mock('./ProductList/ProductList', () => ({
  ProductList: ({ products }: { products: Product[] }) => (
    <div data-testid="product-list">
      {products.map((product) => (
        <span key={product.id}>{product.title}</span>
      ))}
    </div>
  ),
}));

vi.mock('./Pagination/Pagination', () => ({
  Pagination: ({ pages }: { pages: number }) => <div data-testid="pages">{pages}</div>,
}));

const createProduct = (id: number, category = 'electronics'): Product => ({
  id,
  title: `Product ${id}`,
  price: 19.99,
  description: 'Test description',
  category,
  image: 'test.jpg',
});

const products = [
  createProduct(1),
  createProduct(2),
  createProduct(3),
  createProduct(4),
  createProduct(5),
  createProduct(6),
  createProduct(7),
  createProduct(8, 'books'),
];

const CurrentPage = () => {
  const [searchParams] = useSearchParams();

  return <span data-testid="current-page">{searchParams.get('page') ?? 'missing'}</span>;
};

const renderCatalog = (initialEntry = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Catalog />
      <CurrentPage />
    </MemoryRouter>,
  );
};

describe('Catalog', () => {
  beforeEach(() => {
    mocks.productsState.items = [];
    mocks.productsState.isLoading = false;
    mocks.productsState.error = null;
  });

  it('renders loading message', () => {
    mocks.productsState.isLoading = true;

    renderCatalog();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders error message', () => {
    mocks.productsState.error = 'Server error';

    renderCatalog();

    expect(screen.getByText('Error! Server error')).toBeInTheDocument();
  });

  it('renders products and categories', () => {
    mocks.productsState.items = products;

    renderCatalog();

    expect(screen.getByTestId('categories').textContent).toBe('all, electronics, books');

    expect(screen.getByTestId('product-list')).toHaveTextContent('Product 1');
    expect(screen.getByTestId('product-list')).toHaveTextContent('Product 6');

    expect(screen.getByTestId('product-list')).not.toHaveTextContent('Product 7');
    expect(screen.getByTestId('product-list')).not.toHaveTextContent('Product 8');

    expect(screen.getByTestId('pages')).toHaveTextContent('2');
  });

  it('filters products by category and changes pagination', () => {
    mocks.productsState.items = products;

    renderCatalog('/?filter=electronics&page=2');

    expect(screen.getByTestId('pages')).toHaveTextContent('2');

    expect(screen.getByTestId('product-list')).toHaveTextContent('Product 7');
    expect(screen.getByTestId('product-list')).not.toHaveTextContent('Product 1');
    expect(screen.getByTestId('product-list')).not.toHaveTextContent('Product 8');
  });

  it('resets invalid page number to 1', async () => {
    mocks.productsState.items = products;

    renderCatalog('/?page=99');

    await waitFor(() => {
      expect(screen.getByTestId('current-page')).toHaveTextContent('1');
    });
  });

  it('sets page 1 when page parameter is missing', async () => {
    mocks.productsState.items = products;

    renderCatalog();

    await waitFor(() => {
      expect(screen.getByTestId('current-page')).toHaveTextContent('1');
    });
  });
});
