import raw from "./catalog.generated.json";

export type Product = {
  id: number;
  sku: string | null;
  name: string;
  line: string;
  kind: string;
  style: string | null;
  price: number | null;
  onSale: boolean;
  regularPrice: number | null;
  inStock: boolean;
  vehicles: string[];
  years: string[];
  bumperCut: string | null;
  url: string;
};

export const catalog = raw as Product[];

const byId = new Map(catalog.map((p) => [p.id, p]));

export function getProduct(id: number): Product {
  const p = byId.get(id);
  if (!p) throw new Error(`Catalogue product ${id} not found. Re-run scrape/export_site.mjs.`);
  return p;
}

/** Shop groups used by the header menu and the category grid. */
export const groups: Record<string, { label: string; kinds: string[] }> = {
  bullbars: {
    label: "Bullbars and Armour",
    kinds: [
      "Front Bar / Bullbar",
      "Rear Bar / Bumper",
      "Nudge / Sports / Side / Tow Bars",
      "Side & Underbody Protection",
      "Snorkel",
      "Bullbar Spares",
    ],
  },
  winches: {
    label: "Winches and Spares",
    kinds: ["Winch", "Winch Spares & Accessories", "Recovery Gear"],
  },
  overlanding: {
    label: "Overlanding and Camping",
    kinds: [
      "Rooftop Tent",
      "Camping Gear & RTT Accessories",
      "Fridge / Freezer",
      "Roof Rack / Load Bed",
      "Lighting",
      "Lighting Accessories",
      "Suspension",
    ],
  },
};

export function kindStats(kinds: string[]) {
  const list = catalog.filter((p) => kinds.includes(p.kind));
  const priced = list.filter((p) => p.price);
  return {
    count: list.length,
    from: priced.length ? Math.min(...priced.map((p) => p.price as number)) : null,
  };
}
