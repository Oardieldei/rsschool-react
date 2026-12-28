import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CartItem = {
  id: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    addItem: (state, action: PayloadAction<number>) => {
      const isItemExist = state.items.find((item) => item.id === action.payload);

      if (!isItemExist) {
        return {
          ...state,
          items: [
            ...state.items,
            {
              id: action.payload,
              quantity: 1,
            },
          ],
        };
      }

      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id === action.payload)
            return {
              ...item,
              quantity: item.quantity + 1,
            };

          return item;
        }),
      };
    },

    removeItem: (state, action: PayloadAction<number>) => {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    },

    incrementItemCount: (state, action: PayloadAction<number>) => {
      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id === action.payload)
            return {
              ...item,
              quantity: item.quantity + 1,
            };

          return item;
        }),
      };
    },

    decrementItemCount: (state, action: PayloadAction<number>) => {
      return {
        ...state,
        items: state.items
          .map((item) => {
            if (item.id === action.payload)
              return {
                ...item,
                quantity: item.quantity - 1,
              };

            return item;
          })
          .filter((item) => item.quantity > 0),
      };
    },

    clearCart: () => {
      return {
        ...initialState,
      };
    },

    updateCart: (_state, action: PayloadAction<CartItem[]>) => {
      return {
        items: [...action.payload],
      };
    },
  },
});

export const {
  addItem,
  removeItem,
  incrementItemCount,
  decrementItemCount,
  clearCart,
  updateCart,
} = cartSlice.actions;

export const cartReducer = cartSlice.reducer;
