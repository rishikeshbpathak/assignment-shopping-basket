import { useAppSelector } from '../app/hooks';
import { selectBill, selectItemCount } from '../features/basketSelectors';
import { formatPrice } from '../utils/formatPrice';

export default function Header() {
  const count = useAppSelector(selectItemCount);
  const { total } = useAppSelector(selectBill);

  return (
    <header className="border-b border-stone-200 bg-[#fdfcf8] py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-emerald-800">
            Checkout
          </p>
          <h1 className="text-3xl font-semibold">Shopping Basket</h1>
        </div>
        <div className="flex flex-col items-end rounded-xl bg-emerald-800 px-5 py-2.5 text-white">
          <strong>{count} items</strong>
          <span className="text-sm text-emerald-100">{formatPrice(total)}</span>
        </div>
      </div>
    </header>
  );
}