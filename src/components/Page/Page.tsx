import { useEffect } from 'react';
import { fetchProducts } from '../../store/products/productsThunk';
import { useAppDispatch } from '../../store/hooks';

export const Page = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return (
    <div className="full_wrapper">
      <h1 className="title">Mini-shop</h1>
    </div>
  );
};
