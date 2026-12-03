"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { catalog } from "@/data/catalog";
import { makes } from "@/data/vehicles";
import { zar } from "@/lib/format";

const vehicleIndex = makes.flatMap((mk) =>
  mk.models.map((m) => ({ key: `${mk.id}/${m.id}`, make: mk.id, model: m.id, label: `${mk.label} ${m.label}`, hay: `${mk.label} ${m.label}`.toLowerCase() })),
);

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const compact = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const productIndex = catalog.map((p) => ({ p, hay: norm(p.name), sku: p.sku ? compact(p.sku) : "" }));

export default function SearchBox({ id = "site-search", variant = "default" }: { id?: string; variant?: "default" | "modern" }) {
  const modern = variant === "modern";
  const router = useRouter();
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // 120ms debounce keeps the grouped list live without re-filtering 500 products on every key.
  useEffect(() => {
    const t = setTimeout(() => setQuery(value), 120);
    return () => clearTimeout(t);
  }, [value]);

  const results = useMemo(() => {
    const n = norm(query);
    if (n.length < 2) return null;
    const c = compact(query);
    const tokens = n.split(" ");
    const vehicles = vehicleIndex.filter((v) => tokens.every((t) => v.hay.includes(t))).slice(0, 4);
    const skus = c.length >= 3 ? productIndex.filter((x) => x.sku && x.sku.includes(c)).slice(0, 4) : [];
    const skuIds = new Set(skus.map((x) => x.p.id));
    const products = productIndex.filter((x) => !skuIds.has(x.p.id) && tokens.every((t) => x.hay.includes(t))).slice(0, 5);
    return { vehicles, skus, products };
  }, [query]);

  const empty = results && !results.vehicles.length && !results.skus.length && !results.products.length;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    setOpen(false);
    router.push(`/shop?q=${encodeURIComponent(value.trim())}`);
  }

  const close = () => setOpen(false);
  const linkClass = "block px-4 py-3 text-base text-slate-900 hover:bg-slate-50 focus-visible:bg-slate-50";

  return (
    <div
      ref={root}
      className="relative w-full"
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <form role="search" onSubmit={submit} className="flex">
        <label htmlFor={id} className="sr-only">
          Search by vehicle, part number or product
        </label>
        <input
          id={id}
          type="search"
          autoComplete="off"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search vehicle, SKU or product"
          className={
            modern
              ? "h-11 w-full min-w-0 rounded-l-full bg-neutral-100 pl-5 pr-2 text-sm text-neutral-950 outline-none placeholder:text-neutral-500 focus:bg-white focus:ring-2 focus:ring-neutral-900"
              : "h-12 w-full min-w-0 border border-r-0 border-slate-500 bg-white px-4 text-base text-slate-900 placeholder:text-slate-600"
          }
        />
        {modern ? (
          <button type="submit" aria-label="Search" className="flex h-11 w-12 shrink-0 items-center justify-center rounded-r-full bg-neutral-950 text-white transition-colors hover:bg-red-600">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
          </button>
        ) : (
          <button type="submit" className="h-12 shrink-0 bg-slate-900 px-5 text-base font-semibold text-white hover:bg-slate-700">
            Search
          </button>
        )}
      </form>

      {open && results ? (
        <div className={`absolute top-full z-50 max-h-[70vh] overflow-y-auto border border-slate-200 bg-white shadow-xl ${modern ? "right-0 w-[min(36rem,92vw)] rounded-2xl" : "left-0 right-0 md:min-w-[36rem]"}`} role="region" aria-label="Search suggestions">
          {empty ? (
            <p className="px-4 py-4 text-base text-slate-700">
              No match yet. Press Search, or{" "}
              <a className="font-semibold text-blue-700 underline" href={`https://wa.me/27823756051?text=${encodeURIComponent("Hi Winch-In, I'm looking for: " + value)}`}>
                ask us on WhatsApp
              </a>
              .
            </p>
          ) : (
            <>
              {results.vehicles.length ? (
                <section>
                  <h2 className="bg-slate-50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-slate-700">Vehicles</h2>
                  {results.vehicles.map((v) => (
                    <Link key={v.key} href={`/shop?make=${v.make}&model=${v.model}`} onClick={close} className={linkClass}>
                      Parts for {v.label}
                    </Link>
                  ))}
                </section>
              ) : null}
              {results.skus.length ? (
                <section>
                  <h2 className="bg-slate-50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-slate-700">Exact SKU matches</h2>
                  {results.skus.map(({ p }) => (
                    <Link key={p.id} href={`/shop?q=${encodeURIComponent(p.sku ?? p.name)}`} onClick={close} className={`${linkClass} flex items-baseline justify-between gap-4`}>
                      <span>
                        <span className="tnum font-mono text-sm font-semibold">{p.sku}</span> <span className="text-slate-700">{p.name}</span>
                      </span>
                      <span className="tnum shrink-0 font-semibold">{zar(p.price)}</span>
                    </Link>
                  ))}
                </section>
              ) : null}
              {results.products.length ? (
                <section>
                  <h2 className="bg-slate-50 px-4 py-2 text-sm font-bold uppercase tracking-wide text-slate-700">Products and categories</h2>
                  {results.products.map(({ p }) => (
                    <Link key={p.id} href={`/shop?q=${encodeURIComponent(p.sku ?? p.name)}`} onClick={close} className={`${linkClass} flex items-baseline justify-between gap-4`}>
                      <span className="line-clamp-1">{p.name}</span>
                      <span className="tnum shrink-0 font-semibold">{zar(p.price)}</span>
                    </Link>
                  ))}
                </section>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
