import { getProduct, type Product } from "./catalog";

/**
 * Homepage merchandising, keyed by catalogue id so prices and stock always come from the live export.
 * Verified against the catalogue on build day. If an id disappears getProduct() throws, so a stale pick fails the build loudly.
 */

export type BundleSpec = {
  id: string;
  title: string;
  vehicle: string;
  vehicleHref: string;
  blurb: string;
  items: { id: number; label: string }[];
  note?: string;
};

export const bundleSpecs: BundleSpec[] = [
  {
    id: "hilux-travo",
    title: "Hilux Travo Front-End Armour + Winch Kit",
    vehicle: "Toyota Hilux Travo 2026+",
    vehicleHref: "/shop?make=toyota&model=hilux&series=travo-2026",
    blurb: "Bar, winch and recovery points ordered together so one fitting visit does the lot.",
    items: [
      { id: 6020, label: "MCC post type bullbar" },
      { id: 4038, label: "Runva 11XP-A winch, synthetic rope" },
      { id: 6595, label: "Recovery points" },
      { id: 828, label: "11mm soft shackle" },
    ],
  },
  {
    id: "lc79-my24",
    title: "LC79 MY24 Expedition Combo",
    vehicle: "Toyota Land Cruiser 79 MY24 (2024+)",
    vehicleHref: "/shop?make=toyota&model=land-cruiser-79&series=lc79-my24",
    blurb: "Post type bar, 13,000 lb winch and 7 inch night seekers for remote country.",
    items: [
      { id: 1136, label: "MCC post type bullbar" },
      { id: 4052, label: "Runva 13XP-A winch, synthetic rope" },
      { id: 3955, label: "W Night Seeker 7 inch LED spot lights" },
      { id: 828, label: "11mm soft shackle" },
    ],
  },
  {
    id: "weekend-overlander",
    title: "Weekend Overlander Camp Kit",
    vehicle: "Most double cab bakkies and SUVs",
    vehicleHref: "/shop?group=overlanding",
    blurb: "Rooftop tent and dual-zone fridge. Add the Predator roof rack made for your vehicle.",
    items: [
      { id: 3581, label: "Wild Land Desert Cruiser 120 rooftop tent" },
      { id: 5965, label: "Flex KID75 dual-zone fridge-freezer" },
    ],
    note: "Predator roof racks are priced per vehicle. Ask for a quote and we add it to this kit.",
  },
];

export type Bundle = Omit<BundleSpec, "items"> & { items: (Product & { label: string })[]; total: number };

export function getBundles(): Bundle[] {
  return bundleSpecs.map((b) => {
    const items = b.items.map((i) => ({ ...getProduct(i.id), label: i.label }));
    return { ...b, items, total: items.reduce((s, p) => s + (p.price ?? 0), 0) };
  });
}

export type BuildSpec = { id: string; vehicle: string; make: string; model: string; series: string; ids: number[] };

export const buildSpecs: BuildSpec[] = [
  { id: "travo", vehicle: "Hilux Travo 2026+", make: "toyota", model: "hilux", series: "travo-2026", ids: [6020, 4038, 6429] },
  { id: "lc79", vehicle: "Land Cruiser 79 MY24", make: "toyota", model: "land-cruiser-79", series: "lc79-my24", ids: [1136, 4052, 3955] },
  { id: "ranger", vehicle: "Next-Gen Ranger 2023+", make: "ford", model: "ranger", series: "ranger-t9", ids: [966, 1016, 3520] },
  { id: "dmax", vehicle: "Isuzu D-Max Gen 7 2022+", make: "isuzu", model: "d-max", series: "dmax-gen7", ids: [418, 875, 1151] },
];

export function getBuilds() {
  return buildSpecs.map((b) => {
    const items = b.ids.map(getProduct);
    return { ...b, items, total: items.reduce((s, p) => s + (p.price ?? 0), 0) };
  });
}
