import Image from "next/image";
import Link from "next/link";
import { photoFor } from "@/components/ui/ProductPhoto";
import { site } from "@/data/site";

const src = (id: number | null) => (id == null ? null : (photoFor(id)?.src ?? null));

/** Two half-width cards: a winch promo and a collection card. */
export function PairPromo({ winchPhotoId }: { winchPhotoId: number | null }) {
  const img = src(winchPhotoId);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Link href="/shop?kind=Winch" className="group relative flex min-h-72 items-end overflow-hidden rounded-3xl bg-neutral-900 p-8 text-white">
        {img ? <Image src={img} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" /> : null}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="relative">
          <p className="text-sm font-medium text-red-400">Runva winches</p>
          <p className="mt-2 font-display text-2xl font-bold md:text-3xl">Pull harder, for longer</p>
          <p className="mt-2 text-sm text-neutral-200">5 year electrical and lifetime mechanical warranty.</p>
        </div>
      </Link>
      <div className="flex min-h-72 flex-col justify-end rounded-3xl bg-neutral-100 p-8">
        <p className="text-sm font-medium text-red-600">Click and Collect</p>
        <p className="mt-2 font-display text-2xl font-bold text-neutral-950 md:text-3xl">Collect free in Alrode</p>
        <p className="mt-2 text-sm text-neutral-600">
          {site.addressShort}. {site.hoursShort}.
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`}
          rel="noopener"
          className="mt-6 inline-flex h-11 w-fit items-center rounded-full bg-neutral-950 px-6 text-sm font-medium text-white hover:bg-red-600"
        >
          Get directions
        </a>
      </div>
    </div>
  );
}
