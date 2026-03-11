// Header.tsx
// This component represents the top navigation/header of the app.
// It will later contain logo, navigation and user actions (login, points).
import type { FC } from "react";
import { useCart } from "../cart/CartContext";

type HeaderProps = {
  onOpenCart: () => void;
};

const Header: FC<HeaderProps> = ({ onOpenCart }) => {
  const { totalQuantity } = useCart();

  return (
    <header className="bw-full border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <h1 className="text-xl font-semibold tracking-tight">
          Ember Oven
        </h1>
        {/* Placeholder for future actions (login, cart, points) */}
        <div className="flex items-center gap-4 text-sm text-neutral-600">
          <span className="text-neutral-500">Sign in</span>

          <button
            type="button"
            className="relative inline-flex items-center gap-2 rounded-full px-3 py-2 hover:bg-neutral-50 transition"
            aria-label="Open cart"
            onClick={onOpenCart}
          >
            <span className="text-neutral-900 font-medium">Cart</span>

            {totalQuantity > 0 && (
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-neutral-900 text-white text-xs">
                {totalQuantity}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;