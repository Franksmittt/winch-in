import type { Metadata } from "next";
import Heading from "@/components/modern/Heading";
import PopularMarquee from "@/components/modern/popular/PopularMarquee";
import PopularEditorial from "@/components/modern/popular/PopularEditorial";
import PopularWall from "@/components/modern/popular/PopularWall";
import { getPopularTabs } from "@/components/modern/popular/data";

export const metadata: Metadata = { title: "Popular products options", robots: { index: false } };

export default function PopularOptionsPage() {
  const tabs = getPopularTabs();
  const options = [
    { id: "marquee", name: "Option 1: Marquee", bleed: true, note: "One slow, endless row mixing bars, winches and tents. Hover to pause. Full width. This is the live version.", node: <PopularMarquee tabs={tabs} /> },
    { id: "editorial", name: "Option 2: Editorial", bleed: false, note: "Huge category names stay pinned on the left while a staggered two column gallery scrolls on the right.", node: <PopularEditorial tabs={tabs} /> },
    { id: "wall", name: "Option 3: Wall", bleed: false, note: "One dense photo wall mixing all categories. Price always on, name and add button appear on hover.", node: <PopularWall tabs={tabs} /> },
  ];
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Popular products options</h1>
        <p className="mt-2 text-sm text-neutral-600">Same products, three new ideas. Tell me which one you like.</p>
      </div>
      {options.map((o) => (
        <section key={o.id} aria-labelledby={`${o.id}-label`} className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-5">
            <h2 id={`${o.id}-label`} className="font-display text-xl font-bold text-neutral-950">{o.name}</h2>
            <p className="mt-1 text-sm text-neutral-600">{o.note}</p>
          </div>
          <div className="border-t border-neutral-200 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
              <Heading eyebrow="In stock at Alrode" title="Popular right now" body="Live prices and stock from the catalogue. Every item here is on the shelf in Alrode." />
            </div>
            {o.bleed ? (
              <div className="mt-10">{o.node}</div>
            ) : (
              <div className="mx-auto mt-10 max-w-7xl px-4">{o.node}</div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
