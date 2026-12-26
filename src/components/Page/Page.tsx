import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { fetchProducts } from '../../store/products/productsThunk';
import { useAppDispatch } from '../../store/hooks';
import { Catalog } from './Catalog/Catalog';
import { AppLayout } from '../../layouts/AppLayout';
import { Cart } from './Cart/Cart';
import { Error404 } from './Error404/Error404';

export const Page = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Catalog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Error404 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
