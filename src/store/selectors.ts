import type { RootState } from './index';
import type { Product } from './products/productsSlice';

export const selectTotalItems = (state: RootState) => {
  return state.cart.items.reduce((acc, item) => acc + item.quantity, 0);
};

export const selectTotalPrice = (state: RootState) => {
  const cart = state.cart.items;
  const products = state.products.items;

  return cart
    .reduce((acc, cartItem) => {
      const product = products.find((item) => item.id === cartItem.id);

      return acc + (product ? product.price * cartItem.quantity : 0);
    }, 0)
    .toFixed(2);
};

export const selectCartProducts = (state: RootState) => {
  const cart = state.cart.items;
  const products = state.products.items;

  return cart
    .map((cartItem) => ({
      productInfo: products.find((product) => product.id === cartItem.id),
      quantity: cartItem.quantity,
    }))
    .filter(
      (item): item is { productInfo: Product; quantity: number } => item.productInfo !== undefined,
    );
};
