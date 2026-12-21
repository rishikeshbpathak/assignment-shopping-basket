import type { Product } from '../types';

export const products: Product[] = [
  { id: 'bread', name: 'Bread', price: 110, unit: 'loaf' },
  { id: 'milk', name: 'Milk', price: 50, unit: 'bottle' },
  { id: 'cheese', name: 'Cheese', price: 90, unit: 'pack' },
  { id: 'soup', name: 'Soup', price: 60, unit: 'tin' },
  { id: 'butter', name: 'Butter', price: 120, unit: 'pack' },
];

export const productMap = Object.fromEntries(
  products.map((p) => [p.id, p])
) as Record<Product['id'], Product>;