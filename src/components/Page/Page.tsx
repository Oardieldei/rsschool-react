import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { fetchProducts } from '../../store/products/productsThunk';
import { useAppDispatch } from '../../store/hooks';
import { Catalog } from './Catalog/Catalog';
import { AppLayout } from '../../layouts/AppLayout';
import { Cart } from './Cart/Cart';
import { Error404 } from './Error404/Error404';
import { useCartRestore } from '../../hooks/useCartRestore';
import { useCartPersistence } from '../../hooks/useCartPersistence';
import { useTheme } from '../../hooks/useTheme';

export const Page = () => {
  const themeContext = useTheme();
  const dispatch = useAppDispatch();

  const isReady = useCartRestore();

  useEffect(() => {
    if (localStorage.getItem('curTheme')) {
      switch (localStorage.getItem('curTheme')) {
        case 'light':
          themeContext.changeTheme('light');
          break;
        case 'dark':
          themeContext.changeTheme('dark');
          break;
        case 'red':
          themeContext.changeTheme('red');
          break;
        default:
          break;
      }
    }
  }, []);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useCartPersistence(isReady);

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
