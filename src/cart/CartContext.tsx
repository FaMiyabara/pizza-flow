import { createContext, useContext, useEffect, useState } from "react";

export type PizzaSize = "S" | "M" | "L";
export type CartItem = {
  pizzaId: string;
  name: string;
  size: PizzaSize;
  price: number;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  incrementItem: (pizzaId: string, size: PizzaSize) => void;
  decrementItem: (pizzaId: string, size: PizzaSize) => void;
  removeItem: (pizzaId: string, size: PizzaSize) => void;
  totalQuantity: number;
  totalPrice: number;

};

const CartContext = createContext<CartContextType | null>(null);


export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = window.localStorage.getItem("ember-oven:cart");
      return stored ? (JSON.parse(stored) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    try {
      window.localStorage.setItem("ember-oven:cart", JSON.stringify(items));
    } catch {
      // ignore write errors
    }
  }, [items]);

  function addItem(newItem: CartItem) {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.pizzaId === newItem.pizzaId && item.size === newItem.size
      );

      if (existing) {
        return prev.map((item) =>
          item.pizzaId === newItem.pizzaId && item.size === newItem.size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, newItem];
    });
  }

  function incrementItem(pizzaId: string, size: PizzaSize) {
    setItems((prev) =>
      prev.map((item) =>
        item.pizzaId === pizzaId && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decrementItem(pizzaId: string, size: PizzaSize) {
    setItems((prev) =>
      prev
        .map((item) =>
          item.pizzaId === pizzaId && item.size === size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(pizzaId: string, size: PizzaSize) {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.pizzaId === pizzaId && item.size === size)
      )
    );
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        incrementItem,
        decrementItem,
        removeItem,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
