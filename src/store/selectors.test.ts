import { describe, expect, it } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { cartReducer, addItem, updateCart } from './cart/cartSlice';
import { productsReducer } from './products/productsSlice';
import { fetchProducts } from './products/productsThunk';
import { selectTotalItems, selectTotalPrice, selectCartProducts } from './selectors';
import type { Product } from './products/productsSlice';

const productOne: Product = {
  id: 1,
  title: 'Product 1',
  price: 19.99,
  description: 'Description 1',
  category: 'electronics',
  image: 'image1.jpg',
};

const productTwo: Product = {
  id: 2,
  title: 'Product 2',
  price: 5.5,
  description: 'Description 2',
  category: 'books',
  image: 'image2.jpg',
};

const products = [productOne, productTwo];

const createTestStore = () => {
  const testStore = configureStore({
    reducer: {
      cart: cartReducer,
      products: productsReducer,
    },
  });

  testStore.dispatch(fetchProducts.fulfilled(products, 'request-1', undefined));

  return testStore;
};

describe('selectors', () => {
  it('calculates total items in cart', () => {
    const testStore = createTestStore();

    testStore.dispatch(addItem(1));
    testStore.dispatch(addItem(1));
    testStore.dispatch(addItem(2));

    expect(selectTotalItems(testStore.getState())).toBe(3);
  });

  it('calculates total price', () => {
    const testStore = createTestStore();

    testStore.dispatch(addItem(1));
    testStore.dispatch(addItem(1));
    testStore.dispatch(addItem(2));

    expect(selectTotalPrice(testStore.getState())).toBe('45.48');
  });

  it('returns cart products with product information', () => {
    const testStore = createTestStore();

    testStore.dispatch(addItem(1));
    testStore.dispatch(addItem(1));
    testStore.dispatch(addItem(2));

    expect(selectCartProducts(testStore.getState())).toEqual([
      {
        productInfo: productOne,
        quantity: 2,
      },
      {
        productInfo: productTwo,
        quantity: 1,
      },
    ]);
  });

  it('ignores cart items that do not exist in products', () => {
    const testStore = createTestStore();

    testStore.dispatch(
      updateCart([
        { id: 1, quantity: 1 },
        { id: 999, quantity: 2 },
      ]),
    );

    expect(selectCartProducts(testStore.getState())).toEqual([
      {
        productInfo: productOne,
        quantity: 1,
      },
    ]);
  });
});
