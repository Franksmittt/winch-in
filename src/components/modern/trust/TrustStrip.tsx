import { trustItems } from "./data";

/** Option 2, Strip. One slim dark band, icon and two lines per item, thin dividers. Every cell is the same height. */
export default function TrustStrip() {
  return (
    <section aria-label="Why Winch-In" className="bg-neutral-950 text-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustItems.map((t) => (
          <li key={t.title} className="flex h-24 items-center gap-4 border-white/10 sm:px-6 lg:border-l lg:first:border-l-0 lg:first:pl-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-red-500">{t.icon}</span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{t.title}</p>
              <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-neutral-400">{t.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
