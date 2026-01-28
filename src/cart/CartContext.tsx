import { createContext, useContext, useState } from "react";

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
  addItem: (item: CartItem) => void;// add item to cart
  // derived values (computed)
  totalQuantity: number;
  totalPrice: number;

};

const CartContext = createContext<CartContextType | null>(null);


export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);// items in cart
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  console.log("Carrinho:", items)

  function addItem(newItem: CartItem) {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.pizzaId === newItem.pizzaId && item.size === newItem.size
      );// check if item already exists in cart

      if (existing) {
        return prev.map((item) =>
          item === existing
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, newItem];
    });
  }

  return (
    <CartContext.Provider value={{ items, addItem, totalQuantity, totalPrice }}>
      {children}
    </CartContext.Provider>// provide cart context to children
  );
}

export function useCart() {
  const context = useContext(CartContext);// get cart context
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
