import type { Product } from "@/data/catalog";
import { findSeries } from "@/data/vehicles";

function yearWindows(years: string[]): [number, number][] {
  const out: [number, number][] = [];
  for (const y of years) {
    let m = y.match(/^(\d{4})-(\d{4})$/);
    if (m) { out.push([+m[1], +m[2]]); continue; }
    m = y.match(/^(\d{4})-Current$/i) || y.match(/^(\d{4})\+$/);
    if (m) { out.push([+m[1], 2100]); continue; }
    m = y.match(/^MY(\d{2})\+$/);
    if (m) out.push([2000 + +m[1], 2100]);
  }
  return out;
}

/** Kinds that stay visible for any vehicle because they are not vehicle specific. */
const UNIVERSAL_KINDS = new Set([
  "Winch",
  "Recovery Gear",
  "Fridge / Freezer",
  "Lighting",
  "Lighting Accessories",
  "Rooftop Tent",
  "Camping Gear & RTT Accessories",
]);

export type Fit = "fit" | "universal" | null;

export function fitsVehicle(p: Product, make: string, model: string, series: string): Fit {
  const hit = findSeries(make, model, series);
  if (!hit) return null;
  if (!p.vehicles.length) return UNIVERSAL_KINDS.has(p.kind) ? "universal" : null;
  if (!p.vehicles.some((v) => hit.model.match.test(v))) return null;
  const text = `${p.name} ${p.vehicles.join(" ")}`;
  const s = hit.series;
  if (s.nameMatch && !s.nameMatch.test(text)) return null;
  if (s.nameExclude && s.nameExclude.test(text)) return null;
  const windows = yearWindows(p.years);
  if (!windows.length) return "fit";
  const to = s.to ?? 2100;
  return windows.some(([a, b]) => a <= to && b >= s.from) ? "fit" : null;
}
