import Link from "next/link";
import HeroPanels from "@/components/modern/heroes/HeroPanels";
import FinderSteps from "@/components/modern/finders/FinderSteps";
import { getFitCounts } from "@/components/modern/finders/counts";
import TrustStrip from "@/components/modern/trust/TrustStrip";
import CategoryMosaic from "@/components/modern/categories/CategoryMosaic";
import { getCategoryItems } from "@/components/modern/categories/data";
import PopularMarquee from "@/components/modern/popular/PopularMarquee";
import { getPopularTabs } from "@/components/modern/popular/data";
import PriceTagsCompact from "@/components/modern/pricing/PriceTagsCompact";
import Builds from "@/components/modern/Builds";
import Heading from "@/components/modern/Heading";
import { PairPromo } from "@/components/modern/Promos";
import AskCta from "@/components/modern/AskCta";
import { pickProducts } from "@/data/home7";

export default function Home() {
  const popular = getPopularTabs();

  return (
    <>
      <HeroPanels fit />
      <TrustStrip />
      <FinderSteps counts={getFitCounts()} />

      <section aria-labelledby="categories-title" className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <Heading id="categories-title" eyebrow="Shop by category" title="Armour, recovery and camp gear" />
        <div className="mt-12">
          <CategoryMosaic items={getCategoryItems()} />
        </div>
      </section>

      <section aria-labelledby="featured-title" className="pb-20 md:pb-28">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4">
          <Heading id="featured-title" eyebrow="In stock at Alrode" title="Popular right now" body="Live prices and stock from the catalogue. Every item here is on the shelf in Alrode." />
          <ul className="flex flex-wrap gap-2">
            {popular.map((t) => (
              <li key={t.id}>
                <Link href={t.href} className="inline-flex h-11 items-center rounded-full border border-neutral-300 px-5 text-sm font-medium text-neutral-950 hover:border-neutral-950">
                  Shop {t.label.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10">
          <PopularMarquee tabs={popular} />
        </div>
      </section>

      <section aria-label="Importer pricing" className="mx-auto max-w-7xl px-4 pb-20 md:pb-28">
        <PriceTagsCompact />
      </section>

      <section aria-labelledby="builds-title" id="builds" className="mx-auto max-w-7xl scroll-mt-40 px-4 pb-20 md:pb-28">
        <Heading id="builds-title" eyebrow="Complete builds" title="Bar, winch and recovery in one order" body="Each kit is a set of live catalogue products. Add the whole kit, or change it in the cart." />
        <div className="mt-12">
          <Builds />
        </div>
      </section>

      <section aria-label="Collect and fitment" className="mx-auto max-w-7xl px-4 pb-20 md:pb-28">
        <PairPromo winchPhotoId={pickProducts(["Winch"], 1)[0]?.id ?? null} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 md:pb-28">
        <AskCta />
      </section>
    </>
  );
}
