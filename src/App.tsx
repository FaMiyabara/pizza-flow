import { useState } from "react";
import { PIZZAS, Pizza } from "./data/pizzas";
import PizzaCard from "./components/PizzaCard";
import Header from "./components/Header";
import PizzaDetailsModal from "./components/PizzaDetailsModal";
import CartDrawer from "./components/CartDrawer";
import { CartProvider } from "./cart/CartContext";

export default function App() {
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  function handleSelectPizzaFromCart(pizzaId: string) {
    const pizza = PIZZAS.find((p) => p.id === pizzaId) || null;
    setSelectedPizza(pizza);
  }

  return (
    <CartProvider>
      <Header onOpenCart={() => setIsCartOpen(true)} />

      {/* HERO: emotional first impact */}
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-12">
        <div className="rounded-3xl overflow-hidden border border-neutral-200">
          {/* Background image area */}
          <div
            className="h-72 md:h-96 bg-neutral-200"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Text content */}
          <div className="p-6 md:p-10 bg-white">
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-neutral-900">
              Wood-fired pizza, made slowly.
            </h2>

            <p className="mt-4 text-neutral-600 max-w-2xl">
              Crafted with fire, patience, and simple ingredients — the kind of
              meal that feels like coming home.
            </p>

            <div className="mt-6 flex gap-3">
              <button className="px-5 py-3 rounded-full bg-neutral-900 text-white text-sm font-medium">
                Explore the menu
              </button>

              <button className="px-5 py-3 rounded-full border border-neutral-300 text-sm font-medium">
                How rewards work
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <h3 className="font-display text-2xl text-neutral-900">Today’s Picks</h3>

        <p className="mt-2 text-neutral-600">
          A curated selection from our wood-fired oven.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PIZZAS.map((pizza) => (
            <PizzaCard
              key={pizza.id}
              pizza={pizza}
              onOpenDetails={() => setSelectedPizza(pizza)}
            />
          ))}
        </div>

        {selectedPizza && (
          <PizzaDetailsModal
            pizza={selectedPizza}
            onClose={() => setSelectedPizza(null)}
          />
        )}
      </section>
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onSelectPizza={handleSelectPizzaFromCart}
      />
    </CartProvider>
  );
}
