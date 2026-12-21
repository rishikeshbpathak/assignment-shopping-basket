import { useAppDispatch } from '../app/hooks';
import { products } from '../data/products';
import { addItem } from '../features/basketSlice';
import { formatPrice } from '../utils/formatPrice';

export default function ProductList() {
  const dispatch = useAppDispatch();

  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold">Products</h2>
      <p className="mb-2 text-sm text-stone-500">
        Add items to your basket. Offers apply automatically.
      </p>

      {products.map((p) => (
        <div
          key={p.id}
          className="mt-3 flex items-center justify-between rounded-2xl border border-stone-200 p-4"
        >
          <div>
            <strong>{p.name}</strong>
            <div className="text-sm text-stone-500">
              {formatPrice(p.price)} / {p.unit}
            </div>
          </div>
          <button
            onClick={() => dispatch(addItem(p.id))}
            className="cursor-pointer rounded-lg bg-emerald-800 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Add
          </button>
        </div>
      ))}
    </section>
  );
}