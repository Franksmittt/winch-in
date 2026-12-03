import { catalog, kindStats, type Product } from "./catalog";
import { photoFor } from "@/components/ui/ProductPhoto";

/** Products that have a real photo and a live price, in stock first, then most expensive. Keeps the home 7 rails honest. */
export function pickProducts(kinds: string[], n: number, extra?: (p: Product) => boolean): Product[] {
  return catalog
    .filter((p) => kinds.includes(p.kind) && Boolean(p.price) && Boolean(photoFor(p.id)) && (!extra || extra(p)))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock) || (b.price ?? 0) - (a.price ?? 0))
    .slice(0, n);
}

const bannerSpecs = [
  { title: "Armour", href: "/shop?group=bullbars", kinds: ["Front Bar / Bullbar"] },
  { title: "Winches", href: "/shop?kind=Winch", kinds: ["Winch"] },
  { title: "Tents", href: "/shop?kind=Rooftop+Tent", kinds: ["Rooftop Tent"] },
  { title: "Lighting", href: "/shop?kind=Lighting", kinds: ["Lighting"] },
];

export const categoryBanners = bannerSpecs.map((c) => ({
  ...c,
  count: kindStats(c.kinds).count,
  photoId: pickProducts(c.kinds, 1)[0]?.id ?? null,
}));

export const productTabs = [
  { id: "bullbars", label: "Bullbars", kinds: ["Front Bar / Bullbar"], href: "/shop?group=bullbars" },
  { id: "winches", label: "Winches", kinds: ["Winch"], href: "/shop?kind=Winch" },
  { id: "camping", label: "Camping", kinds: ["Rooftop Tent", "Fridge / Freezer"], href: "/shop?group=overlanding" },
];

const offerKinds = ["Front Bar / Bullbar", "Winch", "Rooftop Tent", "Fridge / Freezer", "Lighting", "Snorkel", "Rear Bar / Bumper"];
const sale = pickProducts(offerKinds, 10, (p) => p.onSale);
export const offersAreOnSale = sale.length >= 4;
export const offers = offersAreOnSale ? sale : pickProducts(offerKinds, 10);
