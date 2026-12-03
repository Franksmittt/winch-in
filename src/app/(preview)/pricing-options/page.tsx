import type { Metadata } from "next";
import PriceTagsPhoto from "@/components/modern/pricing/PriceTagsPhoto";
import PriceTagsCompact from "@/components/modern/pricing/PriceTagsCompact";
import PriceTagsTrio from "@/components/modern/pricing/PriceTagsTrio";

export const metadata: Metadata = { title: "Importer pricing options", robots: { index: false } };

const options = [
  { id: "photo", name: "Option 1: Photo in the card", note: "Your original look. The real bar is pictured inside the red card and the competitor card is filled out.", node: <PriceTagsPhoto /> },
  { id: "compact", name: "Option 2: Compact, product up top", note: "Your original look. The bar is pictured beside the headline with a 'Comparing' label, and the cards are lower and wider.", node: <PriceTagsCompact /> },
  { id: "trio", name: "Option 3: Three cards", note: "Your original look. Winch-In, the saving and the competitor each get a card, with the bar faintly behind the red one.", node: <PriceTagsTrio /> },
];

export default function PricingOptionsPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Importer pricing options</h1>
        <p className="mt-2 text-sm text-neutral-600">All three keep the original red and white look, with less empty space and the product shown. Tell me which one you like.</p>
      </div>
      {options.map((o) => (
        <section key={o.id} aria-labelledby={`${o.id}-label`} className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-5">
            <h2 id={`${o.id}-label`} className="font-display text-xl font-bold text-neutral-950">{o.name}</h2>
            <p className="mt-1 text-sm text-neutral-600">{o.note}</p>
          </div>
          <div className="border-t border-neutral-200 bg-white py-12">
            <div className="mx-auto max-w-7xl px-4">{o.node}</div>
          </div>
        </section>
      ))}
    </div>
  );
}
