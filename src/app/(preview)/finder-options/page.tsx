import type { Metadata } from "next";
import FinderBar from "@/components/modern/finders/FinderBar";
import FinderSteps from "@/components/modern/finders/FinderSteps";
import FinderCount from "@/components/modern/finders/FinderCount";
import { getFitCounts } from "@/components/modern/finders/counts";

export const metadata: Metadata = { title: "Vehicle finder options", robots: { index: false } };

export default function FinderOptionsPage() {
  const counts = getFitCounts();
  const options = [
    { id: "bar", name: "Option 1: Search bar", note: "One pill with three cells and a round button, on a dark band. Compact and familiar.", node: <FinderBar counts={counts} /> },
    { id: "steps", name: "Option 2: One question at a time", note: "Tap chips instead of dropdowns. Earlier answers stay on top and can be changed.", node: <FinderSteps counts={counts} /> },
    { id: "count", name: "Option 3: Live count", note: "Dropdowns on the left, a giant number on the right that shows how many parts fit as you choose.", node: <FinderCount counts={counts} /> },
  ];
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Vehicle finder options</h1>
        <p className="mt-2 text-sm text-neutral-600">Same three steps, three designs. Tell me which one you like.</p>
      </div>
      {options.map((o) => (
        <section key={o.id} aria-labelledby={`${o.id}-label`} className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-5">
            <h2 id={`${o.id}-label`} className="font-display text-xl font-bold text-neutral-950">{o.name}</h2>
            <p className="mt-1 text-sm text-neutral-600">{o.note}</p>
          </div>
          <div className="border-t border-neutral-200">{o.node}</div>
        </section>
      ))}
    </div>
  );
}
