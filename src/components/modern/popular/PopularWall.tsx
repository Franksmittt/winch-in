"use client";

import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { zar } from "@/lib/format";
import type { PopItem, PopTab } from "./data";

// Grid spans for a four column wall. Areas add up to 16 cells (4 columns by 4 rows) so the grid has no holes.
const spans = [
  "col-span-2 row-span-2",
  "",
  "",
  "row-span-2",
  "",
  "",
  "col-span-2",
  "",
  "",
  "",
  "",
];

function Tile({ p, span }: { p: PopItem; span: string }) {
  const { addToCart } = useStore();
  return (
    <article className={`group relative overflow-hidden rounded-3xl bg-neutral-200 ${span}`}>
      {p.src ? <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-700 ease-out group-hover:scale-110" /> : null}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100 lg:opacity-0" />
      <span className="tnum absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-neutral-950 shadow-sm">{zar(p.price)}</span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white lg:translate-y-3 lg:opacity-0 lg:transition lg:duration-300 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug">
          <a href={p.url} rel="noopener" className="after:absolute after:inset-0">{p.name}</a>
        </h3>
        <button
          type="button"
          onClick={() => addToCart([{ id: p.id, sku: p.sku, name: p.name, price: p.price }])}
          aria-label={`Add ${p.name} to cart`}
          className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-red-600 text-white transition-colors hover:bg-red-500"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    </article>
  );
}

/** Option 3, Wall. One dense photo wall mixing all categories. No card chrome: price always on, name and add on hover. */
export default function PopularWall({ tabs }: { tabs: PopTab[] }) {
  // Interleave the categories so the wall is mixed, not three blocks.
  const mixed: PopItem[] = [];
  for (let i = 0; mixed.length < spans.length; i += 1) {
    let added = false;
    for (const t of tabs) {
      const p = t.items[i];
      if (p && mixed.length < spans.length) {
        mixed.push(p);
        added = true;
      }
    }
    if (!added) break;
  }

  return (
    <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[13rem] lg:grid-cols-4 lg:grid-flow-dense">
      {mixed.map((p, i) => (
        <Tile key={p.id} p={p} span={spans[i] ?? ""} />
      ))}
    </div>
  );
}
