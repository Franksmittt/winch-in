import Image from "next/image";
import Link from "next/link";
import { zar } from "@/lib/format";
import type { CatItem } from "./data";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Option 1, Rows. One full-width band per category: name on the left, three live products on the right. */
export default function CategoryRows({ items }: { items: CatItem[] }) {
  return (
    <ul className="space-y-3">
      {items.map((c, i) => (
        <li key={c.title}>
          <Link href={c.href} className="group grid items-stretch gap-4 rounded-3xl bg-neutral-100 p-3 transition-colors duration-300 hover:bg-neutral-950 hover:text-white lg:grid-cols-12 lg:gap-6 lg:p-4">
            <div className="flex flex-col justify-between gap-6 px-3 py-3 lg:col-span-4 lg:px-4">
              <span className="font-display text-sm font-bold tracking-widest opacity-50">0{i + 1}</span>
              <div>
                <p className="font-display text-4xl font-bold tracking-tight md:text-5xl">{c.title}</p>
                <p className="mt-2 flex items-center gap-3 text-sm opacity-70">
                  {c.count} products
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-neutral-950 text-white transition-all group-hover:translate-x-1 group-hover:bg-red-600">
                    <Arrow />
                  </span>
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 lg:col-span-8">
              {c.thumbs.slice(0, 3).map((t) => (
                <div key={t.id} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-200">
                  <Image src={t.src} alt="" fill sizes="(min-width: 1024px) 22vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="tnum absolute bottom-2 left-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-950 shadow-sm md:text-sm">{zar(t.price)}</span>
                </div>
              ))}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
