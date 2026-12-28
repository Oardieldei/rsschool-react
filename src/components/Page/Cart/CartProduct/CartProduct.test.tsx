import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CartProduct } from './CartProduct';

import {
  decrementItemCount,
  incrementItemCount,
  removeItem,
} from '../../../../store/cart/cartSlice';

import type { Product } from '../../../../store/products/productsSlice';

const dispatchMock = vi.hoisted(() => vi.fn());

vi.mock('../../../../store/hooks', () => ({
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

describe('CartProduct', () => {
  beforeEach(() => {
    dispatchMock.mockClear();
  });

  it('renders product information', () => {
    render(<CartProduct productInfo={product} quantity={2} />);

    expect(screen.getByText('Test product')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
    expect(screen.getByText('$39.98')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();

    expect(screen.getByRole('img', { name: 'Product Test product' })).toHaveAttribute(
      'src',
      'test.jpg',
    );
  });

  it('dispatches incrementItemCount when + is clicked', () => {
    render(<CartProduct productInfo={product} quantity={2} />);

    fireEvent.click(screen.getByRole('button', { name: '+' }));

    expect(dispatchMock).toHaveBeenCalledWith(incrementItemCount(product.id));
  });

  it('dispatches decrementItemCount when - is clicked', () => {
    render(<CartProduct productInfo={product} quantity={2} />);

    fireEvent.click(screen.getByRole('button', { name: '-' }));

    expect(dispatchMock).toHaveBeenCalledWith(decrementItemCount(product.id));
  });

  it('dispatches removeItem when Remove is clicked', () => {
    render(<CartProduct productInfo={product} quantity={2} />);

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(dispatchMock).toHaveBeenCalledWith(removeItem(product.id));
  });
});
