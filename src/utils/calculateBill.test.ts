import { describe, it, expect } from 'vitest';
import { calculateBill } from './calculateBill';

// all products at 0, then we set only what we need
const makeBasket = (items = {}) => ({
  bread: 0,
  milk: 0,
  cheese: 0,
  soup: 0,
  butter: 0,
  ...items,
});

describe('calculateBill', () => {
  it('empty basket costs nothing', () => {
    const bill = calculateBill(makeBasket());
    expect(bill.subtotal).toBe(0);
    expect(bill.offers).toHaveLength(0);
    expect(bill.total).toBe(0);
  });

  it('adds items with no offer', () => {
    const bill = calculateBill(makeBasket({ bread: 1, milk: 1 }));
    expect(bill.subtotal).toBe(160);
    expect(bill.total).toBe(160);
  });

  // cheese
  it('1 cheese has no offer', () => {
    const bill = calculateBill(makeBasket({ cheese: 1 }));
    expect(bill.offers).toHaveLength(0);
    expect(bill.total).toBe(90);
  });

  it('2 cheese, second one is free', () => {
    const bill = calculateBill(makeBasket({ cheese: 2 }));
    expect(bill.totalSavings).toBe(90);
    expect(bill.total).toBe(90);
  });

  it('3 cheese, only one free', () => {
    const bill = calculateBill(makeBasket({ cheese: 3 }));
    expect(bill.total).toBe(180);
  });

  it('4 cheese, two free', () => {
    const bill = calculateBill(makeBasket({ cheese: 4 }));
    expect(bill.total).toBe(180);
  });

  // soup and bread
  it('soup with bread gives half price bread', () => {
    const bill = calculateBill(makeBasket({ soup: 1, bread: 1 }));
    expect(bill.totalSavings).toBe(55);
    expect(bill.total).toBe(115);
  });

  it('1 soup and 2 bread, only one bread is half price', () => {
    const bill = calculateBill(makeBasket({ soup: 1, bread: 2 }));
    expect(bill.total).toBe(225);
  });

  it('2 soup and 1 bread, only one discount', () => {
    const bill = calculateBill(makeBasket({ soup: 2, bread: 1 }));
    expect(bill.totalSavings).toBe(55);
  });

  it('soup alone has no offer', () => {
    const bill = calculateBill(makeBasket({ soup: 1 }));
    expect(bill.offers).toHaveLength(0);
  });

  // butter
  it('1 butter is a third off', () => {
    const bill = calculateBill(makeBasket({ butter: 1 }));
    expect(bill.totalSavings).toBe(40);
    expect(bill.total).toBe(80);
  });

  it('3 butter is a third off each', () => {
    const bill = calculateBill(makeBasket({ butter: 3 }));
    expect(bill.total).toBe(240);
  });

  // everything together
  it('all offers at once', () => {
    const bill = calculateBill(
      makeBasket({ cheese: 2, soup: 1, bread: 1, butter: 1 })
    );
    expect(bill.subtotal).toBe(470);
    expect(bill.offers).toHaveLength(3);
    expect(bill.totalSavings).toBe(185);
    expect(bill.total).toBe(285);
  });
});