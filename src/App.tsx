import Basket from './components/Basket';
import Header from './components/Header';
import ProductList from './components/ProductList';
import SpecialOffers from './components/SpecialOffers';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f6f1ea] text-stone-800">
      <Header />
      <main className="mx-auto max-w-7xl px-5 pb-10">
        <SpecialOffers />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <ProductList />
          <Basket />
        </div>
      </main>
    </div>
  );
}