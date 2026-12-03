"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { zar } from "@/lib/format";
import type { PopItem, PopTab } from "./data";

function Piece({ p, offset }: { p: PopItem; offset?: boolean }) {
  const { addToCart } = useStore();
  return (
    <article className={`group relative ${offset ? "md:mt-20" : ""}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-neutral-100">
        {p.src ? <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition duration-700 ease-out group-hover:scale-105" /> : null}
        <span className="tnum absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-base font-bold text-neutral-950 shadow-lg">{zar(p.price)}</span>
        <button
          type="button"
          onClick={() => addToCart([{ id: p.id, sku: p.sku, name: p.name, price: p.price }])}
          aria-label={`Add ${p.name} to cart`}
          className="absolute bottom-4 right-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-neutral-950 text-white shadow-lg transition-all hover:scale-110 hover:bg-red-600"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
      <h3 className="mt-4 line-clamp-2 px-1 text-sm font-medium leading-snug text-neutral-950">
        <a href={p.url} rel="noopener" className="after:absolute after:inset-x-0 after:top-0 after:aspect-[4/5]">{p.name}</a>
      </h3>
    </article>
  );
}

/** Option 2, Editorial. Big sticky category names on the left, a staggered two column gallery on the right. */
export default function PopularEditorial({ tabs }: { tabs: PopTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  const items = tab.items.slice(0, 6);
  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <div role="tablist" aria-label="Browse by product type" className="flex flex-row flex-wrap gap-x-6 gap-y-1 lg:flex-col lg:gap-0">
            {tabs.map((t) => {
              const on = t.id === active;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(t.id)}
                  className={`flex items-baseline gap-3 text-left font-display text-5xl font-bold leading-[1.1] tracking-tighter transition-colors lg:text-7xl ${on ? "text-neutral-950" : "text-neutral-300 hover:text-neutral-500"}`}
                >
                  {t.label}
                  <span className={`text-sm font-semibold tracking-normal ${on ? "text-red-600" : "text-transparent"}`}>{t.items.length}</span>
                </button>
              );
            })}
          </div>
          <Link href={tab.href} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-neutral-950 px-7 text-sm font-medium text-white transition-colors hover:bg-red-600">
            View all {tab.label.toLowerCase()}
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>
      </div>

      <div key={tab.id} role="tabpanel" className="grid grid-cols-2 gap-4 md:gap-6 lg:col-span-8">
        <div className="space-y-6 md:space-y-8">{left.map((p) => <Piece key={p.id} p={p} />)}</div>
        <div className="space-y-6 md:space-y-8">{right.map((p, i) => <Piece key={p.id} p={p} offset={i === 0} />)}</div>
      </div>
    </div>
  );
}
