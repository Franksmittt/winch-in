"use client";

import { useId } from "react";
import Select from "./Select";
import { useFinder } from "./useFinder";

const cell = "block w-full bg-transparent px-5 pb-3 pt-0.5 text-base font-semibold text-neutral-950";
const label = "block px-5 pt-3 text-xs font-medium text-neutral-500";

/** Option 1, Search bar. One dark band, one white pill with three cells and a round action button. */
export default function FinderBar({ counts }: { counts: Record<string, number> }) {
  const f = useFinder(counts);
  const uid = useId();
  return (
    <section id="garage" aria-labelledby="finder-title" className="scroll-mt-24 bg-neutral-950 px-4 py-20 text-white md:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-sm font-medium text-red-500">Shop by vehicle</p>
        <h2 id="finder-title" className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Armour and winches for the bakkie you already own.
        </h2>

        <form onSubmit={f.submit} aria-label="Shop by vehicle" className="mt-12 flex flex-col divide-y divide-neutral-200 rounded-3xl bg-white p-2 text-left text-neutral-950 shadow-2xl lg:flex-row lg:items-center lg:divide-x lg:divide-y-0 lg:rounded-full lg:pr-3">
          <div className="flex-1 lg:rounded-l-full">
            <label htmlFor={`${uid}-make`} className={label}>Make</label>
            <Select id={`${uid}-make`} label="Make" value={f.make} onChange={f.setMake} className={cell}>
              <option value="">Select make</option>
              {f.makes.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </Select>
          </div>
          <div className="flex-1">
            <label htmlFor={`${uid}-model`} className={label}>Model</label>
            <Select id={`${uid}-model`} label="Model" value={f.model} onChange={f.setModel} disabled={!f.make} className={cell}>
              <option value="">Select model</option>
              {f.models.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </Select>
          </div>
          <div className="flex-[1.4]">
            <label htmlFor={`${uid}-series`} className={label}>Year or series</label>
            <Select id={`${uid}-series`} label="Year or series" value={f.series} onChange={f.setSeries} disabled={!f.model} className={cell}>
              <option value="">Select year or series</option>
              {f.seriesList.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </Select>
          </div>
          <button
            type="submit"
            disabled={!f.ready}
            className="m-2 inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-8 text-base font-semibold text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500 lg:m-0 lg:ml-3"
          >
            Find parts
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>

        <p className="mt-5 min-h-6 text-sm text-neutral-400" aria-live="polite">
          {f.ready ? `${f.count} parts are made for the ${f.label}.` : "Choose your vehicle and we show only the parts that fit."}
        </p>
      </div>
    </section>
  );
}
