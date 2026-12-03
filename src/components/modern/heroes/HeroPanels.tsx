import { photoFor } from "@/components/ui/ProductPhoto";
import { claims } from "@/data/claims";
import { categoryBanners } from "@/data/home7";
import HeroPanelsClient, { type Panel } from "./HeroPanelsClient";

const blurbs: Record<string, string> = {
  Armour: `MCC steel bars for the vehicles on our list. ${claims.adrLabel}.`,
  Winches: claims.warranty.runva + ".",
  Tents: "Wild Land rooftop tents, on the shelf in Alrode.",
  Lighting: "Spot lights and light bars for night driving.",
};

/** Option 2, Panels. Server builds the panel data from the live catalogue. */
export default function HeroPanels({ fit = false }: { fit?: boolean }) {
  const items: Panel[] = categoryBanners.map((c) => ({
    title: c.title,
    href: c.href,
    count: c.count,
    src: c.photoId == null ? null : (photoFor(c.photoId)?.src ?? null),
    blurb: blurbs[c.title] ?? "",
  }));
  return <HeroPanelsClient items={items} fit={fit} />;
}
