"use client";

import { useId } from "react";
import Select from "./Select";
import { useFinder } from "./useFinder";

const field = "block h-14 w-full rounded-2xl bg-neutral-100 px-5 text-base font-medium text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-neutral-950";

/** Option 3, Live count. Selects on the left, a big number on the right that updates as the vehicle is chosen. */
export default function FinderCount({ counts }: { counts: Record<string, number> }) {
  const f = useFinder(counts);
  const uid = useId();
  return (
    <section id="garage" aria-labelledby="finder-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 md:py-28">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-6 ring-1 ring-neutral-200 md:p-10">
          <p className="text-sm font-medium text-red-600">Shop by vehicle</p>
          <h2 id="finder-title" className="mt-2 font-display text-3xl font-bold leading-[1.05] tracking-tight text-neutral-950 md:text-5xl">
            Armour and winches for the bakkie you already own
          </h2>
          <form onSubmit={f.submit} aria-label="Shop by vehicle" className="mt-8 space-y-3">
            <Select id={`${uid}-make`} label="Make" value={f.make} onChange={f.setMake} className={field}>
              <option value="">1. Make</option>
              {f.makes.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </Select>
            <Select id={`${uid}-model`} label="Model" value={f.model} onChange={f.setModel} disabled={!f.make} className={field}>
              <option value="">2. Model</option>
              {f.models.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </Select>
            <Select id={`${uid}-series`} label="Year or series" value={f.series} onChange={f.setSeries} disabled={!f.model} className={field}>
              <option value="">3. Year or series</option>
              {f.seriesList.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </Select>
          </form>
        </div>

        <div className="relative flex min-h-96 flex-col justify-between overflow-hidden rounded-[2rem] bg-neutral-950 p-6 text-white md:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red-600/30 blur-3xl" />
          <p className="relative text-sm font-medium text-neutral-400">{f.ready ? "Made for your vehicle" : "Your vehicle"}</p>
          <div className="relative" aria-live="polite">
            {f.ready ? (
              <>
                <p className="tnum font-display text-[9rem] font-bold leading-[0.85] tracking-tighter md:text-[12rem]">{f.count}</p>
                <p className="mt-4 font-display text-2xl font-bold tracking-tight md:text-3xl">parts fit the {f.label}</p>
              </>
            ) : (
              <p className="max-w-sm font-display text-4xl font-bold leading-[1.05] tracking-tight text-neutral-600 md:text-5xl">Pick a make, model and year to see what fits.</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => f.submit()}
            disabled={!f.ready}
            className="relative mt-8 inline-flex h-14 w-fit items-center gap-2 rounded-full bg-red-600 px-8 text-base font-semibold text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-neutral-500"
          >
            Show my parts
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
