import { catalog } from "@/data/catalog";
import { makes } from "@/data/vehicles";
import { fitsVehicle } from "@/lib/fitment";

let cache: Record<string, number> | null = null;

/** Number of catalogue products made for each make/model/series, keyed "make/model/series". Built once on the server. */
export function getFitCounts(): Record<string, number> {
  if (cache) return cache;
  const out: Record<string, number> = {};
  for (const mk of makes) {
    for (const md of mk.models) {
      for (const s of md.series) {
        let n = 0;
        for (const p of catalog) if (fitsVehicle(p, mk.id, md.id, s.id) === "fit") n += 1;
        out[`${mk.id}/${md.id}/${s.id}`] = n;
      }
    }
  }
  cache = out;
  return out;
}
