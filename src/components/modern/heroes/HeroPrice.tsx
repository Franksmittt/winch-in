import Image from "next/image";
import Link from "next/link";
import { photoFor } from "@/components/ui/ProductPhoto";
import { getProduct } from "@/data/catalog";
import { claims } from "@/data/claims";
import { zar } from "@/lib/format";

const PRODUCT_ID = 6020;

/** Option 3, Price Gap. The business case as the headline: one big number and a same-scale comparison. */
export default function HeroPrice() {
  const { mcc, arb, source } = claims.arbComparison;
  const saving = Math.round((1 - mcc.price / arb.price) * 100);
  const photo = photoFor(PRODUCT_ID);
  const product = getProduct(PRODUCT_ID);
  const adr = claims.adrLabel.toLowerCase().replace("adr", "ADR");

  return (
    <section aria-labelledby="hero-3-title" className="relative overflow-hidden bg-neutral-950 text-white">
      <div aria-hidden className="absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-red-600/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-red-400">Importer pricing</p>
          <h1 id="hero-3-title" className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
            Pay {saving}% less for a steel bar that is {adr}.
          </h1>

          <p className="mt-12 text-sm text-neutral-400">{mcc.label}</p>
          <p className="tnum font-display text-7xl font-bold leading-none tracking-tighter md:text-[8.5rem]">{zar(mcc.price)}</p>

          <div className="mt-10 max-w-xl space-y-6">
            <div>
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-white">Winch-In</span>
                <span className="tnum font-semibold">{zar(mcc.price)}</span>
              </div>
              <div className="mt-2 h-3 rounded-full bg-white/10">
                <div className="grow-x h-3 rounded-full bg-red-600" style={{ width: `${Math.round((mcc.price / arb.price) * 100)}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-baseline justify-between text-sm text-neutral-400">
                <span>{arb.label}</span>
                <span className="tnum">{zar(arb.price)}</span>
              </div>
              <div className="mt-2 h-3 rounded-full bg-white/10">
                <div className="grow-x h-3 w-full rounded-full bg-neutral-500" />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/shop?group=bullbars" className="inline-flex h-12 items-center rounded-full bg-red-600 px-7 text-sm font-medium text-white hover:bg-white hover:text-neutral-950">
              Shop MCC bullbars
            </Link>
            <Link href="/#builds" className="inline-flex h-12 items-center rounded-full px-7 text-sm font-medium text-white ring-1 ring-white/30 hover:ring-white">
              Complete builds
            </Link>
          </div>
          <p className="mt-8 text-xs text-neutral-500">
            Source: {source}. Prices include VAT as listed.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-white/15">
            {photo ? <Image src={photo.src} alt={photo.alt || product.name} fill priority sizes="(min-width: 1024px) 36vw, 90vw" className="object-cover" /> : null}
          </div>
          <span className="absolute -left-4 -top-4 grid h-24 w-24 place-items-center rounded-full bg-red-600 text-center font-display text-2xl font-bold leading-none shadow-xl">
            -{saving}%
          </span>
        </div>
      </div>
    </section>
  );
}
