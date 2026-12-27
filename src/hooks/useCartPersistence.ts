import { useEffect } from 'react';
import { useAppSelector } from '../store/hooks';

export const useCartPersistence = (isReady: boolean) => {
  const { items: cartItems } = useAppSelector((state) => state.cart);

  useEffect(() => {
    if (isReady) {
      const newCartItems = JSON.stringify(cartItems);
      localStorage.setItem('productCart', newCartItems);
    }
  }, [cartItems, isReady]);
};
