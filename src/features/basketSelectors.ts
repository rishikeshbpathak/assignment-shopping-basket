import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../app/store';
import { calculateBill } from '../utils/calculateBill';

export const selectQuantities = (state: RootState) => state.basket.quantities;
export const selectOrderPlaced = (state: RootState) => state.basket.orderPlaced;

export const selectItemCount = createSelector(selectQuantities, (q) =>
  Object.values(q as Record<string, number>).reduce((a, b) => a + b, 0)
);

export const selectBill = createSelector(selectQuantities, calculateBill);