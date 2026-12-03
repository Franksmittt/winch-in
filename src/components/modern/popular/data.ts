import { pickProducts, productTabs } from "@/data/home7";
import { photoFor } from "@/components/ui/ProductPhoto";
import { brandFor } from "@/components/product/ProductCard";

export type PopItem = {
  id: number;
  sku: string | null;
  name: string;
  price: number;
  regularPrice: number | null;
  off: number;
  inStock: boolean;
  url: string;
  src: string | null;
  brand: string | null;
};
export type PopTab = { id: string; label: string; href: string; items: PopItem[] };

/** Plain, serialisable product data per tab so the interactive layouts can be client components. */
export function getPopularTabs(n = 8): PopTab[] {
  return productTabs.map((t) => ({
    id: t.id,
    label: t.label,
    href: t.href,
    items: pickProducts(t.kinds, n).flatMap((p) =>
      p.price
        ? [
            {
              id: p.id,
              sku: p.sku,
              name: p.name,
              price: p.price,
              regularPrice: p.regularPrice ?? null,
              off: p.onSale && p.regularPrice ? Math.round((1 - p.price / p.regularPrice) * 100) : 0,
              inStock: p.inStock,
              url: p.url,
              src: photoFor(p.id)?.src ?? null,
              brand: brandFor(p),
            },
          ]
        : [],
    ),
  }));
}
