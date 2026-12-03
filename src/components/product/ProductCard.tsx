import type { Product } from "@/data/catalog";
import { whatsappLink } from "@/data/site";
import { monthlyInstalment, zar } from "@/lib/format";
import ProductPhoto from "@/components/ui/ProductPhoto";
import AddToCartButton from "@/components/cart/AddToCartButton";
import type { IconKind } from "@/components/product/StudioPlaceholder";

export function iconForKind(kind: string): IconKind {
  if (/Bar|Bumper|Snorkel|Protection|Nudge/.test(kind)) return "bar";
  if (/Winch|Recovery/.test(kind)) return "winch";
  if (/Tent|Camping/.test(kind)) return "tent";
  if (/Fridge/.test(kind)) return "fridge";
  if (/Rack/.test(kind)) return "rack";
  if (/Light/.test(kind)) return "light";
  return "generic";
}

type Fit = "fit" | "universal" | null | undefined;

/** The catalogue's brand-line field is unreliable (MCC bars often say "Runva"), so read the brand from the product name. */
export function brandFor(p: Product): string | null {
  if (/\bMCC\b/i.test(p.name)) return "MCC";
  if (/wild land/i.test(p.name)) return "Wild Land";
  if (/runva/i.test(p.name) || p.kind === "Winch") return "Runva";
  if (/predator/i.test(p.name)) return "Predator";
  if (/\bflex\b/i.test(p.name)) return "Flex";
  return p.line || null;
}

/** Two flat badges at most: stock first, then one fitment fact. */
function badges(p: Product, fit: Fit) {
  const out: { text: string; cls: string }[] = [];
  out.push(
    p.inStock
      ? { text: "In stock at Alrode", cls: "bg-green-700 text-white" }
      : { text: "Out of stock", cls: "bg-slate-200 text-slate-800" },
  );
  if (fit === "fit") out.push({ text: "Fits your vehicle", cls: "bg-blue-50 text-blue-700" });
  else if (fit === "universal") out.push({ text: "Works with your vehicle", cls: "bg-blue-50 text-blue-700" });
  else if (p.bumperCut === "No cut required") out.push({ text: "No bumper cut", cls: "bg-amber-500 text-slate-900" });
  return out.slice(0, 2);
}

export default function ProductCard({ product: p, fit }: { product: Product; fit?: Fit }) {
  const monthly = p.price && p.price >= 15000 ? monthlyInstalment(p.price * 0.9, 22, 36) : null;
  return (
    <article className="group relative flex h-full flex-col border border-slate-200 bg-white transition duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-lg">
      <div className="relative">
        <ProductPhoto id={p.id} name={p.name} sku={p.sku} icon={iconForKind(p.kind)} className="border-b border-slate-100" />
        <ul className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {badges(p, fit).map((b) => (
            <li key={b.text} className={`px-2 py-1 text-xs font-semibold ${b.cls}`}>
              {b.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {brandFor(p) ? <p className="text-sm font-medium text-slate-600">{brandFor(p)}</p> : null}
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-semibold leading-snug text-slate-900">
          <a href={p.url} rel="noopener" className="after:absolute after:inset-0">
            {p.name}
          </a>
        </h3>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="tnum font-display text-2xl font-bold text-slate-900">{zar(p.price)}</p>
            <p className="text-sm text-slate-600">incl. VAT</p>
          </div>
          {monthly ? <p className="tnum text-sm text-slate-600">From {zar(monthly)} pm over 36 months*</p> : null}
        </div>

        <div className="relative z-10 mt-3">
          {p.price ? (
            <AddToCartButton items={[{ id: p.id, sku: p.sku, name: p.name, price: p.price }]} />
          ) : (
            <a
              href={whatsappLink(`Hi Winch-In, please quote ${p.sku ?? p.name}.`)}
              className="flex h-12 w-full items-center justify-center border border-slate-500 text-base font-semibold text-slate-900 hover:bg-slate-50"
            >
              Ask for a quote
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
