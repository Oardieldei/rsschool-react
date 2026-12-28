import { describe, expect, it } from 'vitest';
import { store } from './index';

describe('store', () => {
  it('contains cart and products reducers', () => {
    expect(store.getState()).toEqual({
      cart: {
        items: [],
      },
      products: {
        items: [],
        isLoading: false,
        error: null,
      },
    });
  });
});
