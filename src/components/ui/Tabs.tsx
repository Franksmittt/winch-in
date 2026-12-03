"use client";

import { useId, useState, type ReactNode } from "react";

/** Accessible tabs. All panels are rendered on the server and only the active one is shown, so there is no loading flash. */
export default function Tabs({ label, tabs }: { label: string; tabs: { id: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const uid = useId();
  return (
    <div>
      <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto border-b border-slate-200">
        {tabs.map((t) => {
          const on = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${uid}-${t.id}-tab`}
              aria-selected={on}
              aria-controls={`${uid}-${t.id}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={`-mb-px h-12 shrink-0 border-b-4 px-4 text-base font-bold transition-colors ${
                on ? "border-red-700 text-slate-900" : "border-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`${uid}-${t.id}-panel`} aria-labelledby={`${uid}-${t.id}-tab`} hidden={active !== t.id} className="pt-8">
          {t.content}
        </div>
      ))}
    </div>
  );
}
