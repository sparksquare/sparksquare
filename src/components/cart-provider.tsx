"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { products, type Product } from "@/lib/products";

export type CartItem = { product: Product; quantity: number };
type CartContextType = {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let savedItems: CartItem[] = [];
    try {
      const saved = localStorage.getItem("spark-square-cart");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          savedItems = parsed.flatMap((entry): CartItem[] => {
            if (typeof entry !== "object" || entry === null) return [];
            const stored = entry as Record<string, unknown>;
            const storedProduct = stored.product;
            if (
              typeof storedProduct !== "object" ||
              storedProduct === null ||
              !("id" in storedProduct) ||
              typeof storedProduct.id !== "string" ||
              typeof stored.quantity !== "number" ||
              !Number.isInteger(stored.quantity) ||
              stored.quantity < 1
            ) {
              return [];
            }
            const product = products.find((candidate) => candidate.id === storedProduct.id);
            if (!product || product.availability !== "Available" || product.stock < 1) return [];
            return [{ product, quantity: Math.min(stored.quantity, product.stock) }];
          });
        }
      }
    } catch {
      savedItems = [];
    }
    queueMicrotask(() => {
      setItems(savedItems);
      hydratedRef.current = true;
    });
  }, []);

  useEffect(() => {
    if (hydratedRef.current) localStorage.setItem("spark-square-cart", JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product) => {
    setItems((current) => {
      const found = current.find((item) => item.product.id === product.id);
      if (found) {
        if (found.quantity >= product.stock) return current;
        return current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      if (product.stock < 1) return current;
      return [...current, { product, quantity: 1 }];
    });
  };
  const removeItem = (id: string) => setItems((current) => current.filter((item) => item.product.id !== id));
  const setQuantity = (id: string, quantity: number) => setItems((current) => current.map((item) => item.product.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock)) } : item));
  const clearCart = () => setItems([]);

  return <CartContext.Provider value={{ items, addItem, removeItem, setQuantity, clearCart, itemCount: items.reduce((sum, item) => sum + item.quantity, 0) }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
