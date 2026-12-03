import Image from "next/image";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { photoFor } from "@/components/ui/ProductPhoto";
import { getBundles } from "@/data/home";
import { zar } from "@/lib/format";

/** Complete builds: bar, winch and recovery, priced as one order. Every line is a live catalogue product. */
export default function Builds() {
  const bundles = getBundles();
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {bundles.map((b) => {
        const cart = b.items.map((i) => ({ id: i.id, sku: i.sku, name: i.name, price: i.price ?? 0 }));
        return (
          <li key={b.id} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-neutral-200 md:p-8">
            <div className="flex -space-x-4">
              {b.items.map((i) => {
                const photo = photoFor(i.id);
                return (
                  <span key={i.id} className="relative h-20 w-20 overflow-hidden rounded-2xl bg-white ring-4 ring-white">
                    {photo ? <Image src={photo.src} alt="" fill sizes="80px" className="object-cover" /> : null}
                  </span>
                );
              })}
            </div>
            <p className="mt-6 text-sm font-medium text-red-600">{b.vehicle}</p>
            <h3 className="mt-1 font-display text-xl font-bold leading-snug text-neutral-950">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{b.blurb}</p>

            <ul className="mt-6 space-y-2 border-t border-neutral-100 pt-6 text-sm text-neutral-700">
              {b.items.map((i) => (
                <li key={i.id} className="flex justify-between gap-4">
                  <span>{i.label}</span>
                  <span className="tnum shrink-0 text-neutral-500">{zar(i.price)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <p className="flex items-baseline justify-between">
                <span className="text-sm text-neutral-600">Total as one order</span>
                <span className="tnum font-display text-2xl font-bold text-neutral-950">{zar(b.total)}</span>
              </p>
              <div className="mt-4">
                <AddToCartButton variant="soft" label="Add the whole kit" items={cart} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
