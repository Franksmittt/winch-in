import Image from "next/image";
import Link from "next/link";
import { zar } from "@/lib/format";
import { getPriceFacts, WhatChips } from "./shared";

const ticks = ["Steel bullbar", "2026 Hilux Travo", "Retail price, VAT included"];

/** Option 1, Photo inside the card. The look you liked, with the real bar shown in the red card and the competitor card filled in. */
export default function PriceTagsPhoto() {
  const f = getPriceFacts();
  return (
    <div className="rounded-[2rem] bg-neutral-100 p-4 md:p-6">
      <div className="px-3 pb-6 pt-4 md:px-6 md:pt-6">
        <p className="text-sm font-medium text-red-600">Importer pricing</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-neutral-950 md:text-5xl">
          Pay {f.saving}% less for a steel bar that is {f.adrTitle}.
        </h2>
        <WhatChips />
      </div>

      <div className="relative grid gap-3 md:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-6 rounded-3xl bg-red-600 p-6 text-white sm:grid-cols-2 md:p-8">
          <div className="flex flex-col justify-between gap-8">
            <p className="inline-flex w-fit rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium">Winch-In</p>
            <div>
              <p className="tnum font-display text-6xl font-bold leading-none tracking-tighter md:text-7xl">{zar(f.mcc.price)}</p>
              <p className="mt-3 text-base text-white/85">{f.mcc.label}</p>
              <Link href="/shop?group=bullbars" className="mt-6 inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white">
                Shop MCC bullbars
              </Link>
            </div>
          </div>
          <div className="relative min-h-52 overflow-hidden rounded-2xl bg-red-700 sm:min-h-0">
            {f.photoSrc ? <Image src={f.photoSrc} alt={f.photoAlt} fill sizes="(min-width: 768px) 28vw, 100vw" className="object-cover" /> : null}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-white p-6 ring-1 ring-neutral-200 md:p-8 md:pl-16">
          <p className="inline-flex w-fit rounded-full bg-neutral-100 px-3.5 py-1.5 text-sm font-medium text-neutral-600">Competitor</p>
          <div>
            <p className="tnum font-display text-5xl font-bold leading-none tracking-tighter text-neutral-400 line-through decoration-2 md:text-6xl">{zar(f.arb.price)}</p>
            <p className="mt-3 text-base text-neutral-500">{f.arb.label}</p>
            <ul className="mt-6 space-y-2 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
              {ticks.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <span className="absolute left-[60%] top-[26%] z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-neutral-950 text-center font-display text-2xl font-bold leading-none text-white shadow-2xl ring-8 ring-neutral-100 md:grid">
          -{f.saving}%
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-2 pt-6 md:px-6">
        <p className="text-base font-medium text-neutral-950">
          You keep <span className="tnum font-display text-xl font-bold text-red-600">{zar(f.diff)}</span> on the bar alone.
        </p>
        <p className="text-xs text-neutral-500">Source: {f.source}. Prices are for comparison only and include VAT as listed.</p>
      </div>
    </div>
  );
}
