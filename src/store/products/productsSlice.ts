import { createSlice } from '@reduxjs/toolkit';
import { fetchProducts } from './productsThunk';

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

type ProductsState = {
  items: Product[];
  isLoading: boolean;
  error: string | null;
};

const initialState: ProductsState = {
  items: [],
  isLoading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    });

    builder.addCase(fetchProducts.fulfilled, (_state, action) => {
      return {
        items: action.payload,
        isLoading: false,
        error: null,
      };
    });

    builder.addCase(fetchProducts.rejected, (state, action) => {
      return {
        ...state,
        isLoading: false,
        error: action.error.message ?? 'Unknown error',
      };
    });
  },
});

export const productsReducer = productsSlice.reducer;
