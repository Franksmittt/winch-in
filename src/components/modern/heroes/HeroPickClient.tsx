"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { zar } from "@/lib/format";

export type PickProduct = { id: number; name: string; price: number; url: string; photo: string };
export type PickTile = { id: string; make: string; model: string; series: string; count: number; href: string; products: PickProduct[] };

/** Tap a vehicle, see what fits. State lives here, data is computed on the server. */
export default function HeroPickClient({ tiles }: { tiles: PickTile[] }) {
  const [active, setActive] = useState(tiles[0]?.id);
  const t = tiles.find((x) => x.id === active) ?? tiles[0];
  if (!t) return null;

  return (
    <section aria-labelledby="hero-1-title" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 id="hero-1-title" className="font-display text-6xl font-bold leading-[0.95] tracking-tight text-neutral-950 md:text-8xl lg:col-span-8">
            Pick your bakkie.
          </h1>
          <p className="text-lg leading-relaxed text-neutral-600 lg:col-span-4">
            Tap your vehicle and see the bars, winches and recovery gear that fit it. Live prices, stock in Alrode.
          </p>
        </div>

        <div id="garage" role="radiogroup" aria-label="Choose your vehicle" className="mt-12 grid scroll-mt-40 grid-cols-2 gap-3 md:grid-cols-4">
          {tiles.map((x) => {
            const on = x.id === t.id;
            return (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setActive(x.id)}
                className={`flex min-h-28 flex-col justify-between rounded-2xl p-5 text-left transition-all duration-200 ${on ? "-translate-y-0.5 bg-neutral-950 text-white shadow-xl" : "bg-neutral-100 text-neutral-950 hover:bg-neutral-200"}`}
              >
                <span className={`text-xs font-medium uppercase tracking-wide ${on ? "text-red-400" : "text-neutral-500"}`}>{x.make}</span>
                <span className="font-display text-xl font-bold leading-tight">{x.model}</span>
                <span className={`text-xs ${on ? "text-neutral-300" : "text-neutral-500"}`}>{x.count} parts</span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-4 rounded-3xl bg-neutral-950 p-6 text-white md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-red-400">Parts that fit</p>
              <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">{t.series}</h2>
            </div>
            <Link href={t.href} className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition-colors hover:bg-red-600 hover:text-white">
              See all {t.count} parts
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          {t.products.length ? (
            <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {t.products.map((p) => (
                <li key={p.id}>
                  <a href={p.url} rel="noopener" className="group block">
                    <span className="relative block aspect-square overflow-hidden rounded-2xl bg-white">
                      <Image src={p.photo} alt="" fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </span>
                    <span className="mt-3 line-clamp-2 block text-sm leading-snug text-neutral-200">{p.name}</span>
                    <span className="tnum mt-1 block font-display text-lg font-bold">{zar(p.price)}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-neutral-300">No listed parts for this vehicle yet. Ask us on WhatsApp and we will check the range.</p>
          )}
        </div>
      </div>
    </section>
  );
}
