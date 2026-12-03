import Image from "next/image";
import Link from "next/link";
import { zar } from "@/lib/format";
import { getPriceFacts } from "./shared";

/** Option 2, Compact with the product up top. Same look, but the bar is pictured beside the headline and the cards are low and wide. */
export default function PriceTagsCompact() {
  const f = getPriceFacts();
  return (
    <div className="rounded-[2rem] bg-neutral-100 p-4 md:p-6">
      <div className="grid items-center gap-6 px-3 pb-6 pt-4 md:grid-cols-[1fr_auto] md:px-6 md:pt-6">
        <div>
          <p className="text-sm font-medium text-red-600">Importer pricing</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-neutral-950 md:text-5xl">
            Pay {f.saving}% less for a steel bar that is {f.adrTitle}.
          </h2>
        </div>
        <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-neutral-200 md:w-64">
          {f.photoSrc ? <Image src={f.photoSrc} alt={f.photoAlt} fill sizes="256px" className="object-cover" /> : null}
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-neutral-950 shadow-md">Steel bullbar, 2026 Hilux Travo</span>
        </div>
      </div>

      <div className="relative grid gap-3 md:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-red-600 p-6 text-white md:p-8 md:pr-20">
          <div>
            <p className="inline-flex rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium">Winch-In</p>
            <p className="tnum mt-5 font-display text-6xl font-bold leading-none tracking-tighter md:text-7xl">{zar(f.mcc.price)}</p>
            <p className="mt-2 text-base text-white/85">{f.mcc.label.split(",")[0]}</p>
          </div>
          <Link href="/shop?group=bullbars" className="inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white">
            Shop MCC bullbars
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-neutral-200 md:p-8 md:pl-20">
          <p className="inline-flex w-fit rounded-full bg-neutral-100 px-3.5 py-1.5 text-sm font-medium text-neutral-600">Competitor</p>
          <div className="mt-5">
            <p className="tnum font-display text-5xl font-bold leading-none tracking-tighter text-neutral-400 line-through decoration-2 md:text-6xl">{zar(f.arb.price)}</p>
            <p className="mt-2 text-base text-neutral-500">{f.arb.label.split(",")[0]}</p>
            <p className="mt-6 border-t border-neutral-200 pt-4 text-sm text-neutral-500">Retail price, VAT included</p>
          </div>
        </div>

        <span className="absolute left-[57.4%] top-10 z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-neutral-950 text-center font-display text-2xl font-bold leading-none text-white shadow-2xl ring-8 ring-neutral-100 md:grid">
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
