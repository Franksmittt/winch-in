"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { GarageVehicle } from "@/data/vehicles";
import { GARAGE_COOKIE, parseGarage } from "@/lib/garage";

export type CartLine = {
  id: number;
  sku: string | null;
  name: string;
  price: number;
  qty: number;
};

type StoreState = {
  vehicle: GarageVehicle | null;
  setVehicle: (v: GarageVehicle | null) => void;
  cart: CartLine[];
  addToCart: (items: Omit<CartLine, "qty">[]) => void;
  removeFromCart: (id: number) => void;
  cartCount: number;
  cartTotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const StoreContext = createContext<StoreState | null>(null);

const CART_KEY = "winchin_cart";
const GARAGE_KEY = "winchin_garage";

export function StoreProvider({ initialVehicle, children }: { initialVehicle: GarageVehicle | null; children: ReactNode }) {
  const [vehicle, setVehicleState] = useState<GarageVehicle | null>(initialVehicle);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Restore state that only exists client side. The garage cookie already seeded the server render.
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      if (savedCart) setCart(JSON.parse(savedCart));
      if (!initialVehicle) {
        const local = parseGarage(localStorage.getItem(GARAGE_KEY));
        if (local) setVehicleState(local);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setVehicle = useCallback((v: GarageVehicle | null) => {
    setVehicleState(v);
    try {
      if (v) {
        const payload = encodeURIComponent(JSON.stringify(v));
        document.cookie = `${GARAGE_COOKIE}=${payload}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
        localStorage.setItem(GARAGE_KEY, payload);
      } else {
        document.cookie = `${GARAGE_COOKIE}=; path=/; max-age=0; samesite=lax`;
        localStorage.removeItem(GARAGE_KEY);
      }
    } catch {}
  }, []);

  const persistCart = (next: CartLine[]) => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {}
    return next;
  };

  const addToCart = useCallback((items: Omit<CartLine, "qty">[]) => {
    setCart((prev) => {
      const next = prev.map((l) => ({ ...l }));
      for (const item of items) {
        const hit = next.find((l) => l.id === item.id);
        if (hit) hit.qty += 1;
        else next.push({ ...item, qty: 1 });
      }
      return persistCart(next);
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart((prev) => persistCart(prev.filter((l) => l.id !== id)));
  }, []);

  const value = useMemo<StoreState>(
    () => ({
      vehicle,
      setVehicle,
      cart,
      addToCart,
      removeFromCart,
      cartCount: cart.reduce((n, l) => n + l.qty, 0),
      cartTotal: cart.reduce((n, l) => n + l.qty * l.price, 0),
      cartOpen,
      setCartOpen,
    }),
    [vehicle, setVehicle, cart, addToCart, removeFromCart, cartOpen]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
