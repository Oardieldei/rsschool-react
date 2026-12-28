import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductList } from './ProductList';
import type { Product } from '../../../../store/products/productsSlice';

vi.mock('./ProductItem/ProductItem', () => ({
  ProductItem: ({ product }: { product: Product }) => <div>{product.title}</div>,
}));

const products: Product[] = [
  {
    id: 1,
    title: 'Product 1',
    price: 10,
    description: 'Description 1',
    category: 'electronics',
    image: 'image1.jpg',
  },
  {
    id: 2,
    title: 'Product 2',
    price: 20,
    description: 'Description 2',
    category: 'books',
    image: 'image2.jpg',
  },
];

describe('ProductList', () => {
  it('renders all products', () => {
    render(<ProductList products={products} />);

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  it('renders empty list when there are no products', () => {
    render(<ProductList products={[]} />);

    expect(screen.queryByText('Product 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
  });
});
