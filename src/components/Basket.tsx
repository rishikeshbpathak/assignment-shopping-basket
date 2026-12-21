import { useAppDispatch, useAppSelector } from '../app/hooks';
import { products } from '../data/products';
import {
  selectItemCount,
  selectOrderPlaced,
  selectQuantities,
} from '../features/basketSelectors';
import { addItem, placeOrder, removeItem } from '../features/basketSlice';
import { formatPrice } from '../utils/formatPrice';
import BillSummary from './BillSummary';

export default function Basket() {
  const dispatch = useAppDispatch();
  const quantities = useAppSelector(selectQuantities);
  const count = useAppSelector(selectItemCount);
  const orderPlaced = useAppSelector(selectOrderPlaced);

  const itemsInBasket = products.filter((p) => quantities[p.id] > 0);

  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold">Basket</h2>
      <p className="mb-2 text-sm text-stone-500">
        Review quantities, savings, and the final bill.
      </p>

      {orderPlaced && (
        <p className="my-3 font-semibold text-emerald-800">
           Order placed. Thank you!
        </p>
      )}

      {itemsInBasket.length === 0 ? (
        <div className="mt-3 rounded-2xl border border-dashed border-stone-300 p-10 text-center">
          <strong>Your basket is empty</strong>
          <p className="mt-1 text-sm text-stone-500">
            Add Bread, Milk, Cheese, Soup, or Butter to see the bill.
          </p>
        </div>
      ) : (
        itemsInBasket.map((p) => (
          <div
            key={p.id}
            className="mt-3 flex items-center justify-between rounded-2xl border border-stone-200 p-4"
          >
            <div>
              <strong>{p.name}</strong>
              <div className="text-sm text-stone-500">
                {formatPrice(p.price)} × {quantities[p.id]}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch(removeItem(p.id))}
                className="h-8 w-8 cursor-pointer rounded-lg border border-stone-300 hover:bg-stone-100"
              >
                −
              </button>
              <span className="w-4 text-center">{quantities[p.id]}</span>
              <button
                onClick={() => dispatch(addItem(p.id))}
                className="h-8 w-8 cursor-pointer rounded-lg border border-stone-300 hover:bg-stone-100"
              >
                +
              </button>
            </div>
          </div>
        ))
      )}

      <BillSummary />

      <button
        disabled={count === 0}
        onClick={() => dispatch(placeOrder())}
        className="mt-3 w-full cursor-pointer rounded-2xl bg-emerald-800 py-4 text-base font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:hover:bg-stone-300"
      >
        Place order
      </button>
    </section>
  );
}