import type { Metadata } from "next";
import Heading from "@/components/modern/Heading";
import CategoryRows from "@/components/modern/categories/CategoryRows";
import CategoryMosaic from "@/components/modern/categories/CategoryMosaic";
import CategoryIndex from "@/components/modern/categories/CategoryIndex";
import { getCategoryItems } from "@/components/modern/categories/data";

export const metadata: Metadata = { title: "Category options", robots: { index: false } };

export default function CategoryOptionsPage() {
  const items = getCategoryItems();
  const options = [
    { id: "rows", name: "Option 1: Rows", note: "One full-width band per category with three live products and prices. Turns black on hover.", node: <CategoryRows items={items} /> },
    { id: "mosaic", name: "Option 2: Mosaic", note: "Four equal cards, each with a 2 by 2 grid of real products. Lifts on hover.", node: <CategoryMosaic items={items} /> },
    { id: "index", name: "Option 3: Index", note: "Giant type list. Hover a word and a product photo pops out beside it.", node: <CategoryIndex items={items} /> },
  ];
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Category options</h1>
        <p className="mt-2 text-sm text-neutral-600">Same four categories, three designs. Tell me which one you like.</p>
      </div>
      {options.map((o) => (
        <section key={o.id} aria-labelledby={`${o.id}-label`} className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-5">
            <h2 id={`${o.id}-label`} className="font-display text-xl font-bold text-neutral-950">{o.name}</h2>
            <p className="mt-1 text-sm text-neutral-600">{o.note}</p>
          </div>
          <div className="border-t border-neutral-200">
            <div className="mx-auto max-w-7xl px-4 py-16 md:py-20">
              <Heading eyebrow="Shop by category" title="Armour, recovery and camp gear" />
              <div className="mt-12">{o.node}</div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
