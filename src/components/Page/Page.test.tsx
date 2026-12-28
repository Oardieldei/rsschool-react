import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Page } from './Page';

import type { useAppDispatch } from '../../store/hooks';
import { fetchProducts } from '../../store/products/productsThunk';
import { useCartRestore } from '../../hooks/useCartRestore';
import { useCartPersistence } from '../../hooks/useCartPersistence';

type AppDispatch = ReturnType<typeof useAppDispatch>;

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn<AppDispatch>(),
}));

vi.mock('../../store/hooks', () => ({
  useAppDispatch: () => mocks.dispatch,
}));

vi.mock('../../store/products/productsThunk', () => ({
  fetchProducts: vi.fn(() => ({
    type: 'products/fetchProducts',
  })),
}));

vi.mock('../../hooks/useCartRestore', () => ({
  useCartRestore: vi.fn(),
}));

vi.mock('../../hooks/useCartPersistence', () => ({
  useCartPersistence: vi.fn(),
}));

vi.mock('../../layouts/AppLayout', async () => {
  const { Outlet } = await import('react-router-dom');

  return {
    AppLayout: () => <Outlet />,
  };
});

vi.mock('./Catalog/Catalog', () => ({
  Catalog: () => <div>Catalog page</div>,
}));

vi.mock('./Cart/Cart', () => ({
  Cart: () => <div>Cart page</div>,
}));

vi.mock('./Error404/Error404', () => ({
  Error404: () => <div>404 page</div>,
}));

describe('Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    window.history.replaceState({}, '', '/#/');

    vi.mocked(useCartRestore).mockReturnValue(true);
  });

  it('renders catalog on the main route', () => {
    render(<Page />);

    expect(screen.getByText('Catalog page')).toBeInTheDocument();
  });

  it('renders cart on /cart route', () => {
    window.history.replaceState({}, '', '/#/cart');

    render(<Page />);

    expect(screen.getByText('Cart page')).toBeInTheDocument();
  });

  it('renders 404 on an unknown route', () => {
    window.history.replaceState({}, '', '/#/unknown');

    render(<Page />);

    expect(screen.getByText('404 page')).toBeInTheDocument();
  });

  it('fetches products when component mounts', () => {
    render(<Page />);

    expect(fetchProducts).toHaveBeenCalledTimes(1);

    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: 'products/fetchProducts',
    });
  });

  it('calls cart persistence with restore status', () => {
    render(<Page />);

    expect(useCartPersistence).toHaveBeenCalledWith(true);
  });
});
