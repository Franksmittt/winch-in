"use client";

import { useFinder } from "./useFinder";

const chip = "inline-flex min-h-12 items-center rounded-full border border-neutral-300 bg-white px-5 text-base font-medium text-neutral-900 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white";

/** Option 2, One question at a time. Chips instead of dropdowns; earlier answers stay on top and can be tapped to change. */
export default function FinderSteps({ counts }: { counts: Record<string, number> }) {
  const f = useFinder(counts);
  const step = !f.make ? 0 : !f.model ? 1 : !f.series ? 2 : 3;
  const crumbs = [
    { n: 1, title: "Make", value: f.mk?.label },
    { n: 2, title: "Model", value: f.md?.label },
    { n: 3, title: "Year or series", value: f.sr?.label },
  ];

  return (
    <section id="garage" aria-labelledby="finder-title" className="scroll-mt-24 bg-neutral-100 px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-red-600">Shop by vehicle</p>
        <h2 id="finder-title" className="mt-2 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-neutral-950 md:text-5xl">
          Armour and winches for the bakkie you already own
        </h2>

        <div className="mt-10 rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-neutral-200 md:p-8">
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Your vehicle">
            {crumbs.map((c, i) => {
              const done = i < step;
              const current = i === step;
              return (
                <li key={c.n}>
                  <button
                    type="button"
                    disabled={!done}
                    onClick={() => f.reset(i as 0 | 1 | 2)}
                    aria-current={current ? "step" : undefined}
                    className={`flex h-20 w-full items-center gap-4 rounded-2xl px-4 text-left transition-colors ${current ? "bg-neutral-950 text-white" : done ? "bg-neutral-100 text-neutral-950 hover:bg-neutral-200" : "bg-neutral-50 text-neutral-400"}`}
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${current ? "bg-red-600 text-white" : done ? "bg-neutral-950 text-white" : "bg-neutral-200 text-neutral-500"}`}>
                      {done ? (
                        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
                          <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3.5-3.5a1 1 0 1 1 1.4-1.4L9 11.6l6.3-6.3a1 1 0 0 1 1.4 0Z" />
                        </svg>
                      ) : (
                        c.n
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs opacity-70">{c.title}</span>
                      <span className="block truncate font-semibold">{c.value ?? (current ? "Choose below" : "Waiting")}</span>
                    </span>
                    {done ? <span className="ml-auto text-xs font-medium underline underline-offset-4">Change</span> : null}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 min-h-40" aria-live="polite">
            {step === 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {f.makes.map((m) => <button key={m.id} type="button" onClick={() => f.setMake(m.id)} className={chip}>{m.label}</button>)}
              </div>
            ) : step === 1 ? (
              <div className="flex flex-wrap gap-2.5">
                {f.models.map((m) => <button key={m.id} type="button" onClick={() => f.setModel(m.id)} className={chip}>{m.label}</button>)}
              </div>
            ) : step === 2 ? (
              <div className="flex flex-wrap gap-2.5">
                {f.seriesList.map((s) => <button key={s.id} type="button" onClick={() => f.setSeries(s.id)} className={chip}>{s.label}</button>)}
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-neutral-950 p-6 text-white md:flex-row md:items-center md:p-8">
                <div>
                  <p className="text-sm text-neutral-400">Your vehicle</p>
                  <p className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">{f.label}</p>
                  <p className="mt-1 text-sm text-neutral-400">{f.count} parts made for it</p>
                </div>
                <button type="button" onClick={() => f.submit()} className="inline-flex h-14 items-center gap-2 rounded-full bg-red-600 px-8 text-base font-semibold text-white hover:bg-red-500">
                  Show my parts
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
