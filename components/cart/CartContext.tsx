"use client";
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  imageUrl?: string;
}

interface CartApi {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  add: (item: Omit<CartItem, "qty">) => void;
  changeQty: (id: string, delta: number) => void;
  remove: (id: string) => void;
  open: () => void;
  close: () => void;
  checkout: () => void;
}

const CartContext = createContext<CartApi | null>(null);
const STORAGE_KEY = "chenti-cart-v1";

export function CartProvider({
  children,
  whatsapp,
  locale,
}: {
  children: React.ReactNode;
  whatsapp: string;
  locale: Locale;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted cart once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist on change (after hydration so we don't clobber storage).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const add: CartApi["add"] = useCallback((item) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === item.id);
      if (ex) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const changeQty: CartApi["changeQty"] = useCallback((id, delta) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const remove: CartApi["remove"] = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const total = useMemo(() => items.reduce((s, i) => s + i.qty * i.price, 0), [items]);

  const checkout = useCallback(() => {
    if (!items.length) return;
    const lines = items.map((i) => `• ${i.name} × ${i.qty} — ₪${i.price * i.qty}`);
    const msg =
      `${t(locale, "order.greeting")}\n\n` +
      lines.join("\n") +
      `\n\n${t(locale, "order.total")}: ₪${total}`;
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  }, [items, total, whatsapp, locale]);

  const api: CartApi = {
    items,
    count,
    total,
    isOpen,
    add,
    changeQty,
    remove,
    open: () => setOpen(true),
    close: () => setOpen(false),
    checkout,
  };

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
