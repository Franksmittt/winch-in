import type { Metadata } from "next";
import { catalog, groups } from "@/data/catalog";
import { fitsVehicle } from "@/lib/fitment";
import { findSeries } from "@/data/vehicles";
import ProductCard from "@/components/product/ProductCard";

export const metadata: Metadata = { title: "Shop" };

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const PAGE = 48;

export default async function Shop({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const group = one(sp.group);
  const kind = one(sp.kind);
  const style = one(sp.style).toLowerCase();
  const q = one(sp.q).trim().toLowerCase();
  const make = one(sp.make);
  const model = one(sp.model);
  const series = one(sp.series);

  const tokens = q.split(/\s+/).filter(Boolean);
  const vehicleOn = Boolean(make && model);
  const vehicleLabel = vehicleOn ? findSeries(make, model, series)?.series.label ?? `${make} ${model}` : null;

  const rows = catalog
    .map((p) => ({ p, fit: vehicleOn ? fitsVehicle(p, make, model, series) : null }))
    .filter(({ p, fit }) => {
      if (group && groups[group] && !groups[group].kinds.includes(p.kind)) return false;
      if (kind && p.kind !== kind) return false;
      if (style && !(p.style ?? "").toLowerCase().startsWith(style)) return false;
      if (tokens.length) {
        const hay = `${p.name} ${p.sku ?? ""}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      if (vehicleOn && !fit) return false;
      return !["Merchandise", "Other"].includes(p.kind) || Boolean(q);
    })
    // Vehicle specific parts first, universal fits after, then in-stock before out-of-stock, then price high to low.
    .sort((a, b) => Number(b.fit === "fit") - Number(a.fit === "fit") || Number(b.p.inStock) - Number(a.p.inStock) || (b.p.price ?? 0) - (a.p.price ?? 0));

  const title = q ? `Results for "${one(sp.q)}"` : vehicleLabel ? `Parts for ${vehicleLabel}` : kind || (group && groups[group]?.label) || "All products";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-slate-900">{title}</h1>
      <p className="tnum mt-2 text-base text-slate-700">
        {rows.length} {rows.length === 1 ? "product" : "products"}
        {rows.length > PAGE ? `, showing the first ${PAGE}` : ""}. Prices include 15% VAT.
      </p>
      <p className="mt-1 text-sm text-slate-700">Preview shop: filters, product pages and checkout are the next build. Cards link to the current product page.</p>

      {rows.length === 0 ? (
        <p className="mt-8 text-base text-slate-700">Nothing matched. Try a shorter search or pick a category from the menu.</p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {rows.slice(0, PAGE).map(({ p, fit }) => (
            <li key={p.id} className="flex">
              <div className="w-full">
                <ProductCard product={p} fit={fit} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
