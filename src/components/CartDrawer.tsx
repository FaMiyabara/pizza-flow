import { useCart } from "../cart/CartContext";

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelectPizza: (pizzaId: string) => void;
};

export default function CartDrawer({ isOpen, onClose, onSelectPizza }: CartDrawerProps) {
  const { items, totalPrice, incrementItem, decrementItem, removeItem } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className="flex-1 bg-black/30"
      />

      {/* Panel */}
      <aside className="h-full w-full max-w-md bg-white shadow-xl border-l border-neutral-200 flex flex-col">
        <header className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="font-display text-xl text-neutral-900">Your cart</h2>

          <button
            type="button"
            className="rounded-full border border-neutral-300 px-3 py-1.5 text-sm text-neutral-600 hover:bg-neutral-50"
            onClick={onClose}
          >
            Close
          </button>
        </header>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-sm text-neutral-500">
              Your cart is empty. Add something delicious to get started.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={`${item.pizzaId}-${item.size}`}
                className="rounded-2xl border border-neutral-200 bg-neutral-50/50 p-4 cursor-pointer hover:border-neutral-300 transition-colors"
                onClick={() => {
                  onSelectPizza(item.pizzaId);
                  onClose();
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-neutral-900">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      Size {item.size} · ${item.price.toFixed(2)} each
                    </p>
                  </div>

                  <p className="text-sm font-medium text-neutral-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-neutral-300 bg-white">
                    <button
                      type="button"
                      className="w-8 h-8 text-sm text-neutral-700 hover:bg-neutral-50 rounded-l-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        decrementItem(item.pizzaId, item.size);
                      }}
                    >
                      −
                    </button>

                    <span className="w-8 text-center text-sm font-medium text-neutral-900">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      className="w-8 h-8 text-sm text-neutral-700 hover:bg-neutral-50 rounded-r-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        incrementItem(item.pizzaId, item.size);
                      }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="text-xs text-neutral-500 hover:text-neutral-800 underline-offset-2 hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeItem(item.pizzaId, item.size);
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <footer className="border-t border-neutral-200 px-6 py-5 space-y-4">
          <div className="flex items-center justify-between text-sm">
            <div>
              <span className="block text-neutral-600">Subtotal</span>
              <span className="block text-xs text-neutral-500">
                Taxes and delivery calculated at checkout.
              </span>
            </div>
            <span className="font-medium text-neutral-900">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            className="w-full rounded-full bg-neutral-900 text-white py-3.5 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={items.length === 0}
          >
            Checkout
          </button>
        </footer>
      </aside>
    </div>
  );
}

