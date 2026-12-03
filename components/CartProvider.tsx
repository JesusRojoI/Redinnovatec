"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products } from "@/lib/products";
import { IVA_RATE, roundMoney } from "@/lib/format";
import type { CartItem, Product } from "@/lib/types";

type DetailedItem = CartItem & { product: Product; lineTotal: number };

type CartContextValue = {
  items: CartItem[];
  detailed: DetailedItem[];
  count: number;
  subtotal: number;
  tax: number;
  total: number;
  hydrated: boolean;
  addItem: (slug: string, qty?: number) => void;
  removeItem: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "ri_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (entry): entry is CartItem =>
              entry &&
              typeof entry.slug === "string" &&
              typeof entry.qty === "number" &&
              products.some((product) => product.slug === entry.slug),
          );
          setItems(valid.map((entry) => ({ ...entry, qty: Math.max(1, Math.min(20, entry.qty)) })));
        }
      }
    } catch {
      setItems([]);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((slug: string, qty = 1) => {
    if (!products.some((product) => product.slug === slug)) return;
    setItems((current) => {
      const existing = current.find((item) => item.slug === slug);
      if (existing) {
        return current.map((item) =>
          item.slug === slug ? { ...item, qty: Math.min(20, item.qty + qty) } : item,
        );
      }
      return [...current, { slug, qty: Math.max(1, Math.min(20, qty)) }];
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const updateQty = useCallback((slug: string, qty: number) => {
    setItems((current) =>
      current.map((item) =>
        item.slug === slug ? { ...item, qty: Math.max(1, Math.min(20, qty)) } : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const detailed = useMemo<DetailedItem[]>(() => {
    return items.flatMap((item) => {
      const product = products.find((entry) => entry.slug === item.slug);
      if (!product) return [];
      return [{ ...item, product, lineTotal: roundMoney(product.price * item.qty) }];
    });
  }, [items]);

  const subtotal = useMemo(
    () => roundMoney(detailed.reduce((sum, item) => sum + item.lineTotal, 0)),
    [detailed],
  );
  const tax = useMemo(() => roundMoney(subtotal * IVA_RATE), [subtotal]);
  const total = useMemo(() => roundMoney(subtotal + tax), [subtotal, tax]);
  const count = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      detailed,
      count,
      subtotal,
      tax,
      total,
      hydrated,
      addItem,
      removeItem,
      updateQty,
      clearCart,
    }),
    [items, detailed, count, subtotal, tax, total, hydrated, addItem, removeItem, updateQty, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
