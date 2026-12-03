import Image from "next/image";
import Link from "next/link";
import type { CatItem } from "./data";

/** Option 2, Mosaic. Four equal white cards, each with a 2 by 2 grid of real products and a title underneath. */
export default function CategoryMosaic({ items }: { items: CatItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((c) => (
        <li key={c.title}>
          <Link href={c.href} className="group flex h-full flex-col rounded-3xl bg-white p-3 shadow-sm ring-1 ring-neutral-200 transition-all hover:-translate-y-1 hover:shadow-xl hover:ring-neutral-950">
            <div className="grid grid-cols-2 gap-2">
              {c.thumbs.slice(0, 4).map((t) => (
                <div key={t.id} className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100">
                  <Image src={t.src} alt="" fill sizes="(min-width: 1024px) 12vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-end justify-between gap-3 px-3 pb-3 pt-6">
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-neutral-950">{c.title}</p>
                <p className="mt-1 text-sm text-neutral-600">{c.count} products</p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-red-600">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
