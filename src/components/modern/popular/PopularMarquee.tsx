import Image from "next/image";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { zar } from "@/lib/format";
import type { PopItem, PopTab } from "./data";

function Card({ p }: { p: PopItem }) {
  return (
    <article className="group relative w-64 shrink-0 md:w-72">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-neutral-100">
        {p.src ? <Image src={p.src} alt="" fill sizes="288px" className="object-cover transition duration-700 group-hover:scale-105" /> : null}
        {p.off > 0 ? <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">-{p.off}%</span> : null}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <h3 className="line-clamp-2 min-h-[2.4rem] text-sm font-medium leading-snug text-neutral-950">
            <a href={p.url} rel="noopener" className="after:absolute after:inset-0">{p.name}</a>
          </h3>
          <p className="tnum mt-1 text-lg font-bold text-neutral-950">{zar(p.price)}</p>
        </div>
        <div className="relative z-10 w-24 shrink-0">
          <AddToCartButton variant="soft" label="Add" items={[{ id: p.id, sku: p.sku, name: p.name, price: p.price }]} />
        </div>
      </div>
    </article>
  );
}

/** Take products in turns from each category so neighbours differ: bar, winch, tent, bar, winch, tent... */
function mix(tabs: PopTab[], perTab: number): PopItem[] {
  const out: PopItem[] = [];
  for (let i = 0; i < perTab; i += 1) {
    for (const t of tabs) {
      const p = t.items[i];
      if (p) out.push(p);
    }
  }
  return out;
}

/** One slow, endless row of bullbars, winches and tents mixed together. Hover or focus pauses it. Static and swipeable with reduced motion. */
export default function PopularMarquee({ tabs, perTab = 6 }: { tabs: PopTab[]; perTab?: number }) {
  const items = mix(tabs, perTab);
  return (
    <div className="marquee overflow-hidden motion-reduce:overflow-x-auto">
      <ul className="marquee-track flex w-max gap-4 px-2" style={{ ["--marquee-speed" as string]: `${items.length * 6}s` }}>
        {items.map((p) => (
          <li key={p.id}><Card p={p} /></li>
        ))}
        {/* Second copy makes the loop seamless. Hidden from assistive tech and tab order. */}
        {items.map((p) => (
          <li key={`dup-${p.id}`} aria-hidden inert className="motion-reduce:hidden"><Card p={p} /></li>
        ))}
      </ul>
    </div>
  );
}
