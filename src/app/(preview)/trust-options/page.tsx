import type { Metadata } from "next";
import TrustTiles from "@/components/modern/trust/TrustTiles";
import TrustStrip from "@/components/modern/trust/TrustStrip";
import TrustBig from "@/components/modern/trust/TrustBig";

export const metadata: Metadata = { title: "Trust row options", robots: { index: false } };

const options = [
  { id: "tiles", name: "Option 1: Tiles", note: "Four equal soft cards with an icon each. Turn black on hover.", node: <TrustTiles /> },
  { id: "strip", name: "Option 2: Strip", note: "One slim dark band with thin dividers. Takes the least space.", node: <TrustStrip /> },
  { id: "big", name: "Option 3: Big words", note: "Oversized one-word statements on a shared top line, small caption underneath.", node: <TrustBig /> },
];

export default function TrustOptionsPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Trust row options</h1>
        <p className="mt-2 text-sm text-neutral-600">Same four facts, three layouts. Tell me which one you like.</p>
      </div>
      {options.map((o) => (
        <section key={o.id} id={o.id} aria-labelledby={`${o.id}-label`} className="bg-white">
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
