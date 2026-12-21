import { productMap } from '../data/products';
import type { AppliedOffer, Bill, Quantities } from '../types';

export function calculateBill(q: Quantities): Bill {
  // 1. Subtotal
  const subtotal = (Object.keys(q) as (keyof Quantities)[]).reduce(
    (sum, id) => sum + q[id] * productMap[id].price,
    0
  );

  const offers: AppliedOffer[] = [];

  // 2. Cheese: buy one get one free -> every 2nd cheese is free
  const freeCheese = Math.floor(q.cheese / 2);
  if (freeCheese > 0) {
    offers.push({
      id: 'cheese-bogof',
      label: `Cheese: buy one, get one free (×${freeCheese})`,
      saving: freeCheese * productMap.cheese.price,
    });
  }

  // 3. Soup + Bread: each soup gives one half price bread
  const discountedBread = Math.min(q.soup, q.bread);
  if (discountedBread > 0) {
    offers.push({
      id: 'soup-bread',
      label: `Soup deal: half price Bread (×${discountedBread})`,
      saving: Math.round((discountedBread * productMap.bread.price) / 2),
    });
  }

  // 4. Butter: a third off
  if (q.butter > 0) {
    offers.push({
      id: 'butter-third',
      label: `Butter: a third off (×${q.butter})`,
      saving: Math.round((q.butter * productMap.butter.price) / 3),
    });
  }

  const totalSavings = offers.reduce((sum, o) => sum + o.saving, 0);

  return { subtotal, offers, totalSavings, total: subtotal - totalSavings };
}