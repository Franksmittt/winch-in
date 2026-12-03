import type { Product } from "@/data/catalog";
import { zar } from "@/lib/format";
import ProductPhoto from "@/components/ui/ProductPhoto";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { brandFor, iconForKind } from "@/components/product/ProductCard";

/** Clean product tile: photo on a soft frame, brand line, two-line name, price and add to cart always visible. */
export default function ProductCard({ product: p }: { product: Product }) {
  const off = p.onSale && p.regularPrice && p.price ? Math.round((1 - p.price / p.regularPrice) * 100) : 0;
  const brand = brandFor(p);

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative">
        <ProductPhoto
          id={p.id}
          name={p.name}
          sku={p.sku}
          icon={iconForKind(p.kind)}
          sizes="(min-width: 1024px) 25vw, 50vw"
          fit="cover"
          className="rounded-2xl ring-1 ring-neutral-200 transition-shadow duration-500 group-hover:shadow-xl"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {off > 0 ? <span className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">-{off}%</span> : null}
          {p.inStock ? <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-emerald-700 shadow-sm">In stock</span> : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        {brand ? <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">{brand}</p> : null}
        <h3 className="mt-1 line-clamp-2 min-h-[2.6rem] text-sm font-medium leading-snug text-neutral-950">
          <a href={p.url} rel="noopener" className="after:absolute after:inset-0">
            {p.name}
          </a>
        </h3>
        <p className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="tnum text-lg font-bold text-neutral-950">{zar(p.price)}</span>
          {off > 0 ? <span className="tnum text-sm text-neutral-400 line-through">{zar(p.regularPrice)}</span> : null}
        </p>
        <div className="relative z-10 mt-3">
          {p.price ? (
            <AddToCartButton variant="soft" items={[{ id: p.id, sku: p.sku, name: p.name, price: p.price }]} />
          ) : (
            <a href={p.url} rel="noopener" className="flex h-11 w-full items-center justify-center rounded-full border border-neutral-300 text-sm font-medium text-neutral-900 hover:border-neutral-900">
              Get a quote
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
