import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Design options", robots: { index: false } };

const pages = [
  { href: "/footer-options", name: "Footer", note: "3 options. Option 2 (Light) is live on every page." },
  { href: "/pricing-options", name: "Importer pricing", note: "3 options. Option 2 (Compact, product up top) is live on the homepage." },
  { href: "/popular-options", name: "Popular right now", note: "3 options. Option 1 (Marquee, one mixed row) is live on the homepage." },
  { href: "/category-options", name: "Shop by category", note: "3 options. Option 2 (Mosaic) is live on the homepage." },
  { href: "/finder-options", name: "Vehicle finder", note: "3 options. Option 2 (One question at a time) is live on the homepage." },
  { href: "/hero-options", name: "Hero", note: "3 options. Option 2 (Panels) is live on the homepage." },
  { href: "/trust-options", name: "Trust row", note: "3 options. Option 2 (Strip) is live on the homepage." },
];

export default function OptionsIndex() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Design options</h1>
      <p className="mt-2 text-sm text-neutral-600">Every comparison page in one place.</p>
      <ul className="mt-8 space-y-3">
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-neutral-200 transition-colors hover:ring-neutral-950">
              <span>
                <span className="block font-display text-lg font-bold text-neutral-950">{p.name}</span>
                <span className="mt-1 block text-sm text-neutral-600">{p.note}</span>
              </span>
              <span aria-hidden className="text-neutral-400">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/" className="mt-8 inline-block text-sm font-medium text-neutral-700 underline underline-offset-4">Back to the site</Link>
    </div>
  );
}
