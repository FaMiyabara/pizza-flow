// prices.ts
// Centralized pricing configuration (USD)
// Keeps pricing logic separate from UI and product data

export type PizzaSize = "S" | "M" | "L";

export const BASE_PRICES = {
  NORMAL: 14,
  PREMIUM: 20,
} as const;

export const SIZE_MULTIPLIER = {
  S: 0.9,
  M: 1,
  L: 1.2,
} as const;

export const EXTRAS_PRICES = {
  STUFFED_CRUST: 3,
  GLUTEN_FREE_DOUGH: 2,
} as const;
