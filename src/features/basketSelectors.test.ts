import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import basketReducer, { addItem } from './basketSlice';
import { selectBill, selectItemCount } from './basketSelectors';

const makeStore = () => configureStore({ reducer: { basket: basketReducer } });

describe('basketSelectors', () => {
  it('item count is 0 when empty', () => {
    const store = makeStore();
    expect(selectItemCount(store.getState())).toBe(0);
  });

  it('item count adds all items', () => {
    const store = makeStore();
    store.dispatch(addItem('cheese'));
    store.dispatch(addItem('cheese'));
    store.dispatch(addItem('soup'));
    expect(selectItemCount(store.getState())).toBe(3);
  });

  it('bill includes the offers', () => {
    const store = makeStore();
    store.dispatch(addItem('cheese'));
    store.dispatch(addItem('cheese'));
    store.dispatch(addItem('soup'));
    const bill = selectBill(store.getState());
    expect(bill.subtotal).toBe(240);
    expect(bill.totalSavings).toBe(90);
    expect(bill.total).toBe(150);
  });
});