import { useEffect, useState } from 'react';
import { updateCart } from '../store/cart/cartSlice';
import { useAppDispatch } from '../store/hooks';
import { isCartItemArray } from '../utils/type-guard';

export const useCartRestore = () => {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const localStorageData = localStorage.getItem('productCart');
      if (!localStorageData) return;

      const parsed: unknown = JSON.parse(localStorageData);
      if (!isCartItemArray(parsed)) return;

      dispatch(updateCart(parsed));
    } catch {
      console.error('JSON в local storage был поврежден.');
    } finally {
      setIsReady(true);
    }
  }, [dispatch]);

  return isReady;
};
