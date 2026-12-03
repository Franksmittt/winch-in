import Image from "next/image";
import Link from "next/link";
import type { CatItem } from "./data";

/** Option 3, Index. Oversized type list. On hover the word slides across and a product photo pops out beside it. */
export default function CategoryIndex({ items }: { items: CatItem[] }) {
  return (
    <ul className="border-b border-neutral-300">
      {items.map((c, i) => {
        const photo = c.thumbs[0];
        return (
          <li key={c.title} className="border-t border-neutral-300">
            <Link href={c.href} className="group relative flex items-center justify-between gap-6 py-6 transition-colors hover:text-red-600 md:py-9">
              <span className="flex items-baseline gap-4 transition-transform duration-500 ease-out group-hover:translate-x-4 md:gap-8">
                <span className="font-display text-sm font-bold tracking-widest text-neutral-400 md:text-base">0{i + 1}</span>
                <span className="font-display text-6xl font-bold leading-none tracking-tighter md:text-8xl xl:text-9xl">{c.title}</span>
              </span>

              {photo ? (
                <span aria-hidden className="pointer-events-none absolute right-32 top-1/2 hidden h-44 w-64 -translate-y-1/2 rotate-3 scale-90 overflow-hidden rounded-2xl opacity-0 shadow-2xl transition duration-500 ease-out group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 lg:block">
                  <Image src={photo.src} alt="" fill sizes="256px" className="object-cover" />
                </span>
              ) : null}

              <span className="flex shrink-0 items-center gap-4 text-neutral-950">
                <span className="hidden text-sm text-neutral-500 sm:block">{c.count} products</span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-neutral-950 text-white transition-colors group-hover:bg-red-600 md:h-14 md:w-14">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
