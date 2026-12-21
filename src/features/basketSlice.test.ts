import { describe, it, expect } from 'vitest';
import reducer, { addItem, removeItem, placeOrder } from './basketSlice';

const start = reducer(undefined, { type: 'init' });

describe('basketSlice', () => {
  it('starts empty', () => {
    expect(start.orderPlaced).toBe(false);
    expect(start.quantities.bread).toBe(0);
  });

  it('adds an item', () => {
    const state = reducer(start, addItem('bread'));
    expect(state.quantities.bread).toBe(1);
  });

  it('adds the same item twice', () => {
    let state = reducer(start, addItem('milk'));
    state = reducer(state, addItem('milk'));
    expect(state.quantities.milk).toBe(2);
  });

  it('removes an item', () => {
    let state = reducer(start, addItem('soup'));
    state = reducer(state, removeItem('soup'));
    expect(state.quantities.soup).toBe(0);
  });

  it('does not go below zero', () => {
    const state = reducer(start, removeItem('butter'));
    expect(state.quantities.butter).toBe(0);
  });

  it('place order empties the basket', () => {
    let state = reducer(start, addItem('cheese'));
    state = reducer(state, placeOrder());
    expect(state.quantities.cheese).toBe(0);
    expect(state.orderPlaced).toBe(true);
  });

  it('adding after an order hides the message', () => {
    let state = reducer(start, placeOrder());
    state = reducer(state, addItem('bread'));
    expect(state.orderPlaced).toBe(false);
  });
});