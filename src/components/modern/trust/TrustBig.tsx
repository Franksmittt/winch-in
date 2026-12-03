import { trustItems } from "./data";

/** Option 3, Big words. Oversized one-word statements with a small caption underneath, aligned on a shared baseline. */
export default function TrustBig() {
  return (
    <section aria-label="Why Winch-In" className="bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-14 lg:grid-cols-4 lg:py-20">
        {trustItems.map((t) => (
          <li key={t.title} className="flex flex-col border-t-2 border-neutral-950 pt-5">
            <p className="font-display text-4xl font-bold leading-none tracking-tight text-neutral-950 md:text-5xl xl:text-6xl">{t.big}</p>
            <p className="mt-4 text-sm font-semibold text-red-600">{t.title}</p>
            <p className="mt-1 text-sm leading-snug text-neutral-600">{t.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
