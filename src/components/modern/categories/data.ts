import { categoryBanners, pickProducts } from "@/data/home7";
import { photoFor } from "@/components/ui/ProductPhoto";

export type CatThumb = { id: number; name: string; price: number; src: string };
export type CatItem = { title: string; href: string; count: number; thumbs: CatThumb[] };

/**
 * Four categories with live product thumbnails. The first product is skipped because the hero already uses it,
 * so this section shows different photos from the panels above.
 */
export function getCategoryItems(thumbs = 4): CatItem[] {
  return categoryBanners.map((c) => ({
    title: c.title,
    href: c.href,
    count: c.count,
    thumbs: pickProducts(c.kinds, thumbs + 1)
      .slice(1)
      .flatMap((p) => {
        const ph = photoFor(p.id);
        return ph && p.price ? [{ id: p.id, name: p.name, price: p.price, src: ph.src }] : [];
      }),
  }));
}
