export type ProductId = 'bread' | 'milk' | 'cheese' | 'soup' | 'butter';

export interface Product {
  id: ProductId;
  name: string;
  price: number; // in pence, to avoid decimal bugs
  unit: string;
}

export type Quantities = Record<ProductId, number>;

export interface AppliedOffer {
  id: string;
  label: string;
  saving: number; // in pence
}

export interface Bill {
  subtotal: number;
  offers: AppliedOffer[];
  totalSavings: number;
  total: number;
}