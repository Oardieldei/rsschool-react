import { describe, expect, it } from 'vitest';
import {
  cartReducer,
  addItem,
  removeItem,
  incrementItemCount,
  decrementItemCount,
  clearCart,
  updateCart,
} from './cartSlice';

describe('cartSlice', () => {
  it('returns initial state', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual({
      items: [],
    });
  });

  it('adds new item to cart', () => {
    const state = cartReducer(undefined, addItem(1));

    expect(state.items).toEqual([{ id: 1, quantity: 1 }]);
  });

  it('increments quantity when adding existing item', () => {
    const initialState = cartReducer(undefined, addItem(1));
    const state = cartReducer(initialState, addItem(1));

    expect(state.items).toEqual([{ id: 1, quantity: 2 }]);
  });

  it('increments item count', () => {
    const initialState = cartReducer(cartReducer(undefined, addItem(1)), addItem(1));

    const state = cartReducer(initialState, incrementItemCount(1));

    expect(state.items).toEqual([{ id: 1, quantity: 3 }]);
  });

  it('decrements item count', () => {
    const initialState = cartReducer(cartReducer(undefined, addItem(1)), addItem(1));

    const state = cartReducer(initialState, decrementItemCount(1));

    expect(state.items).toEqual([{ id: 1, quantity: 1 }]);
  });

  it('removes item when its quantity becomes zero', () => {
    const initialState = cartReducer(undefined, addItem(1));
    const state = cartReducer(initialState, decrementItemCount(1));

    expect(state.items).toEqual([]);
  });

  it('removes item from cart', () => {
    const initialState = cartReducer(cartReducer(undefined, addItem(1)), addItem(2));

    const state = cartReducer(initialState, removeItem(1));

    expect(state.items).toEqual([{ id: 2, quantity: 1 }]);
  });

  it('clears cart', () => {
    const initialState = cartReducer(undefined, addItem(1));
    const state = cartReducer(initialState, clearCart());

    expect(state.items).toEqual([]);
  });

  it('updates cart', () => {
    const cartItems = [
      { id: 1, quantity: 3 },
      { id: 2, quantity: 2 },
    ];

    const state = cartReducer(undefined, updateCart(cartItems));

    expect(state.items).toEqual(cartItems);
  });
});
