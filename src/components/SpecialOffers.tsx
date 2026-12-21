import { offerCards } from '../data/offers';

export default function SpecialOffers() {
  return (
    <section className="my-6 rounded-3xl border border-black-200 p-5">
      <h2 className="mb-4 text-xl font-semibold">Special offers</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {offerCards.map((o) => (
          <div key={o.title} className="rounded-2xl bg-white p-4">
            <h3 className="mb-2 text-lg font-semibold">{o.title}</h3>
            <p className="text-stone-600">{o.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}