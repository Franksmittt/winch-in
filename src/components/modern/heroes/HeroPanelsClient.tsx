"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type Panel = { title: string; href: string; count: number; src: string | null; blurb: string };

/**
 * Full-height category panels. The active one grows, the rest compress.
 * With `fit`, the hero is sized to exactly fill the screen below whatever sits above it (header, garage banner),
 * so nothing else shows until the visitor scrolls.
 */
export default function HeroPanelsClient({ items, fit = false }: { items: Panel[]; fit?: boolean }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!fit) return;
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty("--hero-top", `${Math.round(top)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [fit]);

  const size = fit
    ? "h-[calc(100svh-var(--hero-top,11rem)-4rem)] min-h-[26rem] lg:h-[calc(100svh-var(--hero-top,11rem))] lg:min-h-[26rem]"
    : "lg:h-[44rem]";

  return (
    <section ref={ref} aria-labelledby="hero-2-title" className={`flex flex-col bg-neutral-950 text-white ${size}`}>
      <h1 id="hero-2-title" className="sr-only">
        Winch-In: armour, winches, tents and lighting for your 4x4
      </h1>

      <div onMouseLeave={() => setActive(0)} className="flex min-h-0 flex-1 flex-col gap-1.5 px-2 pb-2 pt-4 lg:flex-row">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <Link
              key={it.title}
              href={it.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative flex min-h-14 flex-1 overflow-hidden rounded-3xl lg:min-h-0 bg-neutral-900 transition-[flex] duration-700 ease-out ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
            >
              {it.src ? <Image src={it.src} alt="" fill priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" /> : null}
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
              <span className="absolute left-5 top-4 hidden font-display text-sm font-bold tracking-widest text-white/70 md:left-6 md:top-6 md:block">0{i + 1}</span>
              <div className="relative mt-auto w-full p-3 md:p-8">
                <p className="font-display text-lg font-bold leading-tight tracking-tight md:text-3xl lg:text-4xl">{it.title}</p>
                <p className="mt-0.5 hidden text-sm text-white/70 md:block">{it.count} products</p>
                <div className={`hidden overflow-hidden transition-all duration-500 lg:block ${on ? "lg:max-h-40 lg:opacity-100" : "lg:max-h-0 lg:opacity-0"}`}>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-200">{it.blurb}</p>
                  <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-red-600 px-5 text-sm font-medium text-white">
                    Shop {it.title.toLowerCase()}
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
