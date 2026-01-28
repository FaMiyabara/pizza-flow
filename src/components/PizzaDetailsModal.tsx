import { Pizza } from "../data/pizzas";
import { BASE_PRICES, SIZE_MULTIPLIER } from "../data/prices";
import { useState } from "react";
import { useCart } from "../cart/CartContext";
import type { PizzaSize } from "../cart/CartContext";


type Props = {
  pizza: Pizza;
  onClose: () => void;
};

export default function PizzaDetailsModal({ pizza, onClose }: Props) {
  const [size, setSize] = useState<PizzaSize>("M");
  const { addItem } = useCart();

  const basePrice = BASE_PRICES[pizza.category] ?? BASE_PRICES.NORMAL;
  const price = basePrice * SIZE_MULTIPLIER[size];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <button
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-label="Close"
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-lg">
        <h3 className="font-display text-2xl text-neutral-900">{pizza.name}</h3>

        <p className="mt-2 text-sm text-neutral-600">{pizza.description}</p>

        {/* Ingredients */}
        <div className="mt-4">
          <p className="text-sm font-medium text-neutral-900">Ingredients</p>

          <div className="mt-2 flex flex-wrap gap-2">
            {pizza.ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="text-xs px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div className="mt-6">
          <p className="text-sm font-medium text-neutral-900">Size</p>

          <div className="mt-2 flex gap-2">
            {(["S", "M", "L"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-4 py-2 rounded-full text-sm border ${size === s
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "border-neutral-300 text-neutral-700"
                  }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <span className="text-lg font-medium text-neutral-900">
            ${price.toFixed(2)}
          </span>

          <button
            className="rounded-full bg-neutral-900 text-white px-5 py-3 text-sm"
            onClick={() => {
              addItem({
                pizzaId: pizza.id,
                name: pizza.name,
                size,
                price,
                quantity: 1,
              });
              onClose();
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
