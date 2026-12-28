import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ProductItem } from './ProductItem';
import { addItem } from '../../../../../store/cart/cartSlice';
import type { Product } from '../../../../../store/products/productsSlice';

const dispatchMock = vi.hoisted(() => vi.fn());

vi.mock('../../../../../store/hooks', () => ({
  useAppDispatch: () => dispatchMock,
}));

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 19.99,
  description: 'Test description',
  category: 'electronics',
  image: 'test.jpg',
};

describe('ProductItem', () => {
  beforeEach(() => {
    dispatchMock.mockClear();
  });

  it('renders product information', () => {
    render(<ProductItem product={product} />);

    expect(screen.getByText('Test product')).toBeInTheDocument();
    expect(screen.getByText('$19.99')).toBeInTheDocument();
    expect(screen.getByText('electronics')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();

    expect(screen.getByRole('img', { name: 'Product Test product' })).toHaveAttribute(
      'src',
      'test.jpg',
    );
  });

  it('dispatches addItem when Buy now is clicked', () => {
    render(<ProductItem product={product} />);

    fireEvent.click(screen.getByRole('button', { name: 'Buy now' }));

    expect(dispatchMock).toHaveBeenCalledTimes(1);
    expect(dispatchMock).toHaveBeenCalledWith(addItem(product.id));
  });
});
