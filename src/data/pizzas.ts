// pizzas.ts
// Mock data for the pizza catalog.
// Product data only (no pricing, no UI logic).

/* -----------------------------
   Types
----------------------------- */

export type PizzaCategory = "NORMAL" | "PREMIUM";

/**
 * Tags are used for navigation and UX filtering,
 * not for pricing.
 */
export type PizzaTag = "VEGGIE" | "MEAT" | "SPICY";

/**
 * Core Pizza model
 */
export type Pizza = {
  id: string;
  name: string;
  category: PizzaCategory; // affects pricing (later)
  tags: PizzaTag[];        // affects navigation / filters
  image: string;
  description: string;
  ingredients: string[];
};

/* -----------------------------
   Mock Data
----------------------------- */

export const PIZZAS: Pizza[] = [
  {
    id: "margherita",
    name: "Classic Margherita",
    category: "NORMAL",
    tags: ["VEGGIE"],
    image: `https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1600&q=80`,
    description:
      "Traditional Italian pizza with tomato sauce, mozzarella, and fresh basil.",
    ingredients: ["Tomato Sauce", "Mozzarella", "Basil", "Olives"],
  },

  {
    id: "pepperoni-feast",
    name: "Pepperoni Feast",
    category: "NORMAL",
    tags: ["MEAT"],
    image: `https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80`,
    description:
      "Loaded with crispy pepperoni and extra mozzarella cheese.",
    ingredients: ["Pepperoni", "Mozzarella", "Tomato Sauce", "Olives"],
  },

  {
    id: "truffle-mushroom",
    name: "Truffle Mushroom",
    category: "PREMIUM",
    tags: ["VEGGIE"],
    image: `https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80`,
    description:
      "Wild forest mushrooms drizzled with luxury white truffle oil.",
    ingredients: ["Wild Mushrooms", "Truffle Oil", "Parmesan", "Olives", "Garlic"],
  },
];
