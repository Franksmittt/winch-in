import { trustItems } from "./data";

/** Option 1, Tiles. Four equal cards in a grid. Fixed minimum height, icon on top, same layout in each. */
export default function TrustTiles() {
  return (
    <section aria-label="Why Winch-In" className="bg-white">
      <ul className="mx-auto grid max-w-7xl auto-rows-fr grid-cols-2 gap-3 px-4 py-8 lg:grid-cols-4 lg:gap-4 lg:py-10">
        {trustItems.map((t) => (
          <li key={t.title} className="flex min-h-44 flex-col justify-between rounded-3xl bg-neutral-100 p-5 transition-colors hover:bg-neutral-950 hover:text-white md:p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-red-600 shadow-sm">{t.icon}</span>
            <div>
              <p className="font-display text-lg font-bold leading-tight tracking-tight md:text-xl">{t.title}</p>
              <p className="mt-1 text-sm leading-snug opacity-70">{t.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
