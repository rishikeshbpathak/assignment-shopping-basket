import { useAppSelector } from '../app/hooks';
import { selectBill } from '../features/basketSelectors';
import { formatPrice } from '../utils/formatPrice';

export default function BillSummary() {
  const { subtotal, offers, total } = useAppSelector(selectBill);

  return (
    <div className="mt-5 rounded-2xl bg-stone-900 p-5 text-white">
      <h4 className="mb-3 text-sm font-semibold tracking-wider text-stone-300">
        BILL
      </h4>

      <div className="flex justify-between py-1.5">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className="flex justify-between py-1.5 text-stone-400">
        <span>Special offers</span>
        {offers.length === 0 && <span>None applied</span>}
      </div>

      {offers.map((o) => (
        <div key={o.id} className="flex justify-between py-1.5 text-emerald-300">
          <span>{o.label}</span>
          <span>-{formatPrice(o.saving)}</span>
        </div>
      ))}

      <div className="mt-2 flex justify-between border-t border-stone-700 pt-3.5 text-lg font-bold">
        <span>Total payable</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  );
}