import type { CartItem } from '../store/cart/cartSlice';

const isCartItem = (item: unknown): item is CartItem => {
  if (typeof item !== 'object' || item === null) return false;

  if (!('id' in item) || !('quantity' in item)) return false;

  return typeof item.id === 'number' && typeof item.quantity === 'number';
};

export function isCartItemArray(value: unknown): value is CartItem[] {
  return Array.isArray(value) && value.every(isCartItem);
}
