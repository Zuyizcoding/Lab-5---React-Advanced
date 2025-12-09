import { createSelector, createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {},
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { id, name, price } = action.payload;
      const existing = state.items[id];
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items[id] = { id, name, price, quantity: 1 };
      }
      // Fix: Round to 2 decimal places to avoid floating-point precision issues
      state.totalAmount = Number((state.totalAmount + price).toFixed(2));
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const existing = state.items[id];
      if (!existing) return;
      existing.quantity -= 1;
      state.totalAmount = Math.max(0, state.totalAmount - existing.price);
      if (existing.quantity <= 0) {
        delete state.items[id];
      }
    },
    clearCart: (state) => {
      state.items = {};
      state.totalAmount = 0;
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (state) => Object.values(state.cart.items);
export const selectCartTotal = (state) => state.cart.totalAmount;

export const selectCartTax = createSelector([selectCartTotal], (total) =>
  Number((total * 0.1).toFixed(2))
);
