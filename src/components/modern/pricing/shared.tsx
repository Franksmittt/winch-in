import { photoFor } from "@/components/ui/ProductPhoto";
import { getProduct } from "@/data/catalog";
import { claims } from "@/data/claims";

const PRODUCT_ID = 6020;

/** Everything the three pricing layouts share, so only the design changes. */
export function getPriceFacts() {
  const { mcc, arb, source } = claims.arbComparison;
  const photo = photoFor(PRODUCT_ID);
  const product = getProduct(PRODUCT_ID);
  return {
    mcc,
    arb,
    source,
    saving: Math.round((1 - mcc.price / arb.price) * 100),
    diff: arb.price - mcc.price,
    adr: claims.adrLabel,
    adrTitle: claims.adrLabel.toLowerCase().replace("adr", "ADR"),
    photoSrc: photo?.src ?? null,
    photoAlt: photo?.alt || product.name,
  };
}

/** Three short chips that say what is being compared before anyone reads the headline. */
export function WhatChips({ dark = false }: { dark?: boolean }) {
  const { adr } = getPriceFacts();
  const items = ["Steel bullbar", "2026 Hilux Travo", adr];
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${dark ? "bg-white/10 text-white" : "bg-neutral-100 text-neutral-700"}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}
