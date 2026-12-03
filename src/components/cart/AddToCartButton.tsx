"use client";

import { useStore } from "@/context/StoreContext";

export type CartItem = { id: number; sku: string | null; name: string; price: number };

/** `soft` is the modern product-card button. `default` and `dark` are the older shop styles. */
export default function AddToCartButton({
  items,
  label = "Add to cart",
  tone = "red",
  variant = "default",
  className = "",
}: {
  items: CartItem[];
  label?: string;
  tone?: "red" | "dark";
  variant?: "default" | "soft";
  className?: string;
}) {
  const { addToCart } = useStore();

  if (variant === "soft") {
    return (
      <button
        type="button"
        onClick={() => addToCart(items)}
        className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 text-sm font-medium text-white transition-colors hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${className}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          <path d="M12 5v14M5 12h14" />
        </svg>
        {label}
      </button>
    );
  }

  const colour = tone === "red" ? "bg-red-700 text-white hover:bg-red-800" : "bg-slate-900 text-white hover:bg-slate-700";
  return (
    <button
      type="button"
      onClick={() => addToCart(items)}
      className={`flex h-12 w-full items-center justify-center gap-2 px-4 text-base font-bold transition-colors ${colour} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 5v14M5 12h14" />
      </svg>
      {label}
    </button>
  );
}
