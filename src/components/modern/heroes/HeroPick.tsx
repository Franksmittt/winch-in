import { catalog } from "@/data/catalog";
import { makes } from "@/data/vehicles";
import { fitsVehicle } from "@/lib/fitment";
import { photoFor } from "@/components/ui/ProductPhoto";
import HeroPickClient, { type PickTile } from "./HeroPickClient";

const picks: [string, string][] = [
  ["toyota", "hilux"],
  ["ford", "ranger"],
  ["isuzu", "d-max"],
  ["toyota", "land-cruiser-79"],
  ["toyota", "land-cruiser-300"],
  ["volkswagen", "amarok"],
  ["mitsubishi", "triton"],
  ["nissan", "navara"],
];

function buildTiles(): PickTile[] {
  return picks.flatMap(([make, model]) => {
    const mk = makes.find((m) => m.id === make);
    const md = mk?.models.find((m) => m.id === model);
    if (!mk || !md) return [];
    const series = md.series[md.series.length - 1];
    const fit = catalog.filter((p) => fitsVehicle(p, make, model, series.id) === "fit");
    const products = fit
      .filter((p) => p.price && photoFor(p.id))
      .sort((a, b) => Number(b.inStock) - Number(a.inStock) || (b.price ?? 0) - (a.price ?? 0))
      .slice(0, 4)
      .map((p) => ({ id: p.id, name: p.name, price: p.price as number, url: p.url, photo: photoFor(p.id)!.src }));
    return [
      {
        id: `${make}-${model}`,
        make: mk.label,
        model: md.label,
        series: series.label,
        count: fit.length,
        href: `/shop?make=${make}&model=${model}&series=${series.id}`,
        products,
      },
    ];
  });
}

/** Option 1, Pick Your Bakkie. Tap-to-select vehicle tiles with live matching parts. */
export default function HeroPick() {
  return <HeroPickClient tiles={buildTiles()} />;
}
