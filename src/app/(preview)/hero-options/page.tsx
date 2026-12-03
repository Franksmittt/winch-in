import type { Metadata } from "next";
import HeroPick from "@/components/modern/heroes/HeroPick";
import HeroPanels from "@/components/modern/heroes/HeroPanels";
import HeroPrice from "@/components/modern/heroes/HeroPrice";

export const metadata: Metadata = {
  title: "Hero options",
  robots: { index: false },
};

const options = [
  {
    id: "pick",
    name: "Option 1: Pick Your Bakkie",
    note: "Tap a vehicle tile and the parts that fit it appear straight away, with live prices. No dropdowns.",
    node: <HeroPick />,
  },
  {
    id: "panels",
    name: "Option 2: Panels",
    note: "Four full-height category panels. Move across them and the active one grows. Stacked cards on phones.",
    node: <HeroPanels />,
  },
  {
    id: "price",
    name: "Option 3: Price Gap",
    note: "The business case as the headline: one big price and a same-scale comparison bar.",
    node: <HeroPrice />,
  },
];

export default function HeroOptionsPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Hero options</h1>
        <p className="mt-2 text-sm text-neutral-600">Three homepage heroes, all live. Tell me which one you like.</p>
        <nav aria-label="Jump to option" className="mt-6 flex flex-wrap gap-2">
          {options.map((o) => (
            <a key={o.id} href={`#${o.id}`} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-800 ring-1 ring-neutral-200 hover:ring-neutral-900">
              {o.name}
            </a>
          ))}
        </nav>
      </div>

      {options.map((o) => (
        <section key={o.id} id={o.id} aria-labelledby={`${o.id}-label`} className="scroll-mt-6 overflow-hidden bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6">
            <h2 id={`${o.id}-label`} className="font-display text-xl font-bold text-neutral-950">
              {o.name}
            </h2>
            <p className="mt-1 text-sm text-neutral-600">{o.note}</p>
          </div>
          <div className="border-t border-neutral-200">{o.node}</div>
        </section>
      ))}
    </div>
  );
}
