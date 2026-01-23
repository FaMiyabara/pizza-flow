import { Pizza } from "../data/pizzas";
import { BASE_PRICES, SIZE_MULTIPLIER } from "../data/prices";

type PizzaCardProps = {
  pizza: Pizza;
};

export default function PizzaCard({ pizza }: PizzaCardProps) {
  // Default size for catalog display
  const size = "M";

  // Base price depends on pizza category (NORMAL or PREMIUM)
  const basePrice = BASE_PRICES[pizza.category];

  // Final price calculation
  const price = basePrice * SIZE_MULTIPLIER[size];
  return (

    <article className="rounded-3xl border border-neutral-200 overflow-hidden bg-white min-h-[360px]">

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
      <div className="p-5 flex flex-col">
        <h4 className="font-display text-lg text-neutral-900">
          {pizza.name}
        </h4>

        <p className="mt-2 text-sm text-neutral-600">
          {pizza.description}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-neutral-900">
            ${price.toFixed(2)}
          </span>

          <button className="text-sm font-medium text-neutral-700 hover:text-neutral-900">
            Add
          </button>
        </div>


      </div>
    </article>
  );
}
