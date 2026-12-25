import { createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts } from '../../api/productApi';
import type { Product } from './productsSlice';

export const fetchProducts = createAsyncThunk<Product[], void>(
  'products/fetchProducts',
  async () => {
    return getProducts();
  },
);
