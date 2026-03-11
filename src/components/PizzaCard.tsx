import { useState } from "react";
import { Pizza } from "../data/pizzas";
import { BASE_PRICES, SIZE_MULTIPLIER } from "../data/prices";
import { useCart } from "../cart/CartContext";

type PizzaCardProps = {
  pizza: Pizza;
  onOpenDetails: () => void;
};

export default function PizzaCard({ pizza, onOpenDetails }: PizzaCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // Default size for catalog display
  const size = "M" as const;



  // Base price depends on pizza category (NORMAL or PREMIUM)
  const basePrice = BASE_PRICES[pizza.category] ?? BASE_PRICES.NORMAL;


  // Final price calculation
  const price = basePrice * SIZE_MULTIPLIER[size];

  // Ingredients UI rule:
  // - show up to 3 chips
  // - if there are more, show a "+N" chip
  const maxIngredients = 3;
  const visibleIngredients = pizza.ingredients.slice(0, maxIngredients);
  const remainingCount = Math.max(0, pizza.ingredients.length - maxIngredients);

  return (

    <article
      role="button"
      tabIndex={0}
      onClick={onOpenDetails}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onOpenDetails();
        }
      }}
      className="rounded-3xl border border-neutral-200 overflow-hidden bg-white min-h-[360px] flex flex-col cursor-pointer hover:shadow-md transition-shadow"
    >

      {/* Image */}
      <div
        className="h-48 bg-neutral-100"
        style={{
          backgroundImage: `url("${pizza.image}"), linear-gradient(to bottom, rgba(0,0,0,0.04), rgba(0,0,0,0.04))`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />


      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h4 className="font-display text-lg text-neutral-900">
          {pizza.name}
        </h4>

        <p className="mt-2 text-sm text-neutral-600">
          {pizza.description}
        </p>

        {/* Ingredients (chips) */}
        <div className="mt-4 flex flex-wrap gap-2 min-h-[56px] content-start items-start">
          {visibleIngredients.map((ingredient) => (
            <span
              key={ingredient}
              className="text-xs px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200"
            >
              {ingredient}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="text-xs px-3 py-1 rounded-full bg-neutral-900 text-white">
              +{remainingCount}
            </span>
          )}
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-neutral-900">
            ${price.toFixed(2)}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addItem({
                pizzaId: pizza.id,
                name: pizza.name,
                size: size,
                price,
                quantity: 1,
              });
              setJustAdded(true);
              setTimeout(() => setJustAdded(false), 600);
            }}
            className={`text-sm font-medium transition-transform ${
              justAdded ? "scale-95 text-neutral-500" : "text-neutral-900"
            }`}
          >
            {justAdded ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article >
  );
}
