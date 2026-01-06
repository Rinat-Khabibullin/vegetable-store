import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../types/Product';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ product: Product; delta: number }>
    ) => {
      const { product, delta } = action.payload;

      if (!delta) return;

      const existing = state.items.find((item) => item.product.id === product.id);
      if (existing) {
        existing.quantity += delta;
        if (existing.quantity <= 0) {
          state.items = state.items.filter((item) => item.product.id !== product.id);
        }
        return;
      }

      if (delta > 0) {
        state.items.push({ product, quantity: delta });
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.product.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
