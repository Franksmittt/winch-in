"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/context/StoreContext";
import { whatsappLink } from "@/data/site";
import { zar } from "@/lib/format";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, cartTotal, cartCount } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (cartOpen) closeRef.current?.focus();
  }, [cartOpen]);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const message =
    "Hi Winch-In, I would like a quote for:\n" +
    cart.map((l) => `${l.qty} x ${l.sku ?? l.name} (${zar(l.price)})`).join("\n") +
    `\nTotal ${zar(cartTotal)} incl. VAT`;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your cart">
      <button type="button" aria-label="Close cart" className="absolute inset-0 bg-slate-900/60" onClick={() => setCartOpen(false)} tabIndex={-1} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="font-display text-xl font-bold">Your cart ({cartCount})</h2>
          <button ref={closeRef} type="button" onClick={() => setCartOpen(false)} className="h-12 px-4 text-base font-semibold text-slate-900 underline underline-offset-4">
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="p-4 text-base text-slate-700">Your cart is empty. Pick a complete build or choose parts for your vehicle.</p>
        ) : (
          <ul className="flex-1 divide-y divide-slate-200 overflow-y-auto">
            {cart.map((l) => (
              <li key={l.id} className="flex items-start justify-between gap-4 p-4">
                <div>
                  <p className="text-base font-semibold leading-snug">{l.name}</p>
                  {l.sku ? <p className="tnum font-mono text-sm text-slate-700">{l.sku}</p> : null}
                  <p className="tnum mt-1 text-sm text-slate-700">Qty {l.qty}</p>
                </div>
                <div className="text-right">
                  <p className="tnum text-base font-bold">{zar(l.price * l.qty)}</p>
                  <button type="button" onClick={() => removeFromCart(l.id)} className="min-h-12 text-sm font-semibold text-red-700 underline underline-offset-4">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {cart.length > 0 ? (
          <div className="border-t border-slate-200 p-4">
            <p className="flex items-baseline justify-between text-base">
              <span className="font-semibold">Total incl. VAT</span>
              <span className="tnum text-2xl font-bold">{zar(cartTotal)}</span>
            </p>
            <p className="mt-1 text-sm text-slate-700">Checkout is being connected. Send this cart to the Alrode team and they will confirm stock and a fitted price.</p>
            <a
              href={whatsappLink(message)}
              className="mt-3 flex h-12 w-full items-center justify-center bg-green-700 text-base font-bold text-white hover:bg-green-800"
            >
              Send Cart on WhatsApp
            </a>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
