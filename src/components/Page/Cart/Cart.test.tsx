import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Cart } from './Cart';

import type { useAppDispatch } from '../../../store/hooks';
import type { useNavigate } from 'react-router-dom';
import { selectCartProducts } from '../../../store/selectors';
import { clearCart } from '../../../store/cart/cartSlice';
import type { Product } from '../../../store/products/productsSlice';

type AppDispatch = ReturnType<typeof useAppDispatch>;
type NavigateFunction = ReturnType<typeof useNavigate>;
type RootState = Parameters<typeof selectCartProducts>[0];

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn<AppDispatch>(),
  navigate: vi.fn<NavigateFunction>(),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');

  return {
    ...actual,
    useNavigate: () => mocks.navigate,
  };
});

vi.mock('../../../store/hooks', () => ({
  useAppDispatch: () => mocks.dispatch,
  useAppSelector: <TSelected,>(selector: (state: RootState) => TSelected) => selector(mockState),
}));

vi.mock('./CartProduct/CartProduct', () => ({
  CartProduct: ({
    productInfo,
    quantity,
  }: {
    productInfo: Pick<Product, 'title'>;
    quantity: number;
  }) => (
    <div>
      {productInfo.title} x {quantity}
    </div>
  ),
}));

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 19.99,
  description: 'Test description',
  category: 'electronics',
  image: 'test.jpg',
};

const mockState: RootState = {
  products: {
    items: [product],
    isLoading: false,
    error: null,
  },
  cart: {
    items: [
      {
        id: product.id,
        quantity: 2,
      },
    ],
  },
};

describe('Cart', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders cart products and total price', () => {
    render(<Cart />);

    expect(screen.getByText('Your Cart')).toBeInTheDocument();
    expect(screen.getByText('Test product x 2')).toBeInTheDocument();
    expect(screen.getByText('$39.98')).toBeInTheDocument();
  });

  it('navigates to catalog when Back to Catalog is clicked', () => {
    render(<Cart />);

    fireEvent.click(screen.getByRole('button', { name: '← Back to Catalog' }));

    expect(mocks.navigate).toHaveBeenCalledWith('/');
  });

  it('clears cart when Remove all is clicked', () => {
    render(<Cart />);

    fireEvent.click(screen.getByRole('button', { name: 'Remove all' }));

    expect(mocks.dispatch).toHaveBeenCalledWith(clearCart());
  });
});
