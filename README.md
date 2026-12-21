# Shopping Basket Checkout

A simple shopping basket app. Pick products, and the bill is worked out for you, with special offers applied automatically.

Live demo: https://assignment-shopping-basket.vercel.app/

## What it does

- Add products to the basket and change quantities
- Applies these offers by itself:
  - Cheese: buy one, get one free
  - Soup: get a half price Bread with each Soup
  - Butter: a third off
- Shows the subtotal, each saving, and the final total
- Place order button to finish

## Built with

React, TypeScript, Redux Toolkit, Tailwind CSS and Vite.

## How to run

You need Node.js 20 or newer.

```bash
git clone (https://github.com/rishikeshbpathak/assignment-shopping-basket)
cd shopping-basket
npm install
npm run dev
```

Then open http://localhost:5173

To make a production build, run `npm run build`.

## Folder layout

```
src/
  app/          Redux store
  components/   Screen parts (header, products, basket, bill)
  data/         Product list and offer text
  features/     Basket state (Redux)
  types/        TypeScript types
  utils/        Bill calculation and price formatting
```

## Notes

- Prices are kept in pence (£1.10 is 110) so there are no decimal mistakes.
- Only quantities are stored in Redux. The bill is calculated from them, so it always matches the basket.
- All offer rules are in `src/utils/calculateBill.ts`.
