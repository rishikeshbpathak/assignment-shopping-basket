export const formatPrice = (pence: number): string =>
  `£${(pence / 100).toFixed(2)}`;