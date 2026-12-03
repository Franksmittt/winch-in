import Image from "next/image";
import Link from "next/link";
import { zar } from "@/lib/format";
import { getPriceFacts, WhatChips } from "./shared";

/** Option 3, Three cards. Winch-In, the saving, the competitor. The saving gets its own card so nothing is left empty. */
export default function PriceTagsTrio() {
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

      <div className="grid gap-3 md:grid-cols-[1.2fr_0.9fr_1fr]">
        <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl bg-red-600 p-6 text-white md:p-8">
          {f.photoSrc ? <Image src={f.photoSrc} alt={f.photoAlt} fill sizes="(min-width: 768px) 36vw, 100vw" className="object-cover opacity-30 mix-blend-multiply" /> : null}
          <p className="relative inline-flex w-fit rounded-full bg-white/20 px-3.5 py-1.5 text-sm font-medium">Winch-In</p>
          <div className="relative">
            <p className="tnum font-display text-5xl font-bold leading-none tracking-tighter md:text-6xl">{zar(f.mcc.price)}</p>
            <p className="mt-3 text-base text-white/90">{f.mcc.label}</p>
          </div>
        </div>

        <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-3xl bg-neutral-950 p-6 text-center text-white md:p-8">
          <p className="font-display text-7xl font-bold leading-none tracking-tighter md:text-8xl">-{f.saving}%</p>
          <p className="text-base text-neutral-300">
            <span className="tnum font-semibold text-white">{zar(f.diff)}</span> less for the same type of bar
          </p>
          <Link href="/shop?group=bullbars" className="mt-3 inline-flex h-12 items-center rounded-full bg-red-600 px-7 text-sm font-medium text-white transition-colors hover:bg-white hover:text-neutral-950">
            Shop MCC bullbars
          </Link>
        </div>

        <div className="flex min-h-72 flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-neutral-200 md:p-8">
          <p className="inline-flex w-fit rounded-full bg-neutral-100 px-3.5 py-1.5 text-sm font-medium text-neutral-600">Competitor</p>
          <div>
            <p className="tnum font-display text-5xl font-bold leading-none tracking-tighter text-neutral-400 line-through decoration-2 md:text-6xl">{zar(f.arb.price)}</p>
            <p className="mt-3 text-base text-neutral-500">{f.arb.label}</p>
          </div>
        </div>
      </div>

      <p className="px-3 pb-2 pt-6 text-xs text-neutral-500 md:px-6">Source: {f.source}. Prices are for comparison only and include VAT as listed.</p>
    </div>
  );
}
