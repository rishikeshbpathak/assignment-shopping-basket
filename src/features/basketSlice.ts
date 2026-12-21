import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ProductId, Quantities } from '../types';

interface BasketState {
  quantities: Quantities;
  orderPlaced: boolean;
}

const emptyQuantities: Quantities = {
  bread: 0,
  milk: 0,
  cheese: 0,
  soup: 0,
  butter: 0,
  // whew other product come the
};

const initialState: BasketState = {
  quantities: emptyQuantities,
  orderPlaced: false,
};

const basketSlice = createSlice({
  name: 'basket',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<ProductId>) {
      state.quantities[action.payload] += 1;
      state.orderPlaced = false;
    },
    removeItem(state, action: PayloadAction<ProductId>) {
      if (state.quantities[action.payload] > 0) {
        state.quantities[action.payload] -= 1;
      }
    },
    placeOrder(state) {
      state.quantities = { ...emptyQuantities };
      state.orderPlaced = true;
    },
  },
});

export const { addItem, removeItem, placeOrder } = basketSlice.actions;
export default basketSlice.reducer;