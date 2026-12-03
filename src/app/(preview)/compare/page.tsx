import type { Metadata } from "next";

export const metadata: Metadata = { title: "Old site vs new site", robots: { index: false } };

const rows: { area: string; old: string; neu: string }[] = [
  { area: "Platform", old: "WordPress with the Elementor page builder", neu: "Next.js and React, one codebase" },
  { area: "Finding parts", old: "Menu of categories and product lists", neu: "Choose make, model and year, see the parts that fit" },
  { area: "Product catalogue", old: "Browse by category", neu: "517 products with search and filters" },
  { area: "Pricing story", old: "No importer price comparison on the home page", neu: "Clear importer price vs retail, shown on the home page" },
  { area: "Trade and wholesale", old: "Login and wholesale page", neu: "Wholesale page and trade login, kept in the new design" },
  { area: "Mobile", old: "Depends on the theme and page builder", neu: "Built mobile first, with a thumb-reach bar for Find parts and WhatsApp" },
  { area: "Hosting", old: "WordPress plugins and theme need regular updates", neu: "Vercel, auto-deploy from GitHub on every push" },
];

const why: { title: string; body: string }[] = [
  { title: "Faster pages", body: "Next.js sends only what each page needs and caches it. We will measure both sites before quoting speed numbers." },
  { title: "Fewer moving parts", body: "WordPress runs on themes and plugins from many authors. Each one is a security and update risk. The new site has no plugins to patch." },
  { title: "Built for the buyer", body: "The vehicle finder, importer pricing and bundles are custom features, not add-ons bolted onto a page builder." },
  { title: "Safer updates", body: "Every change is saved in GitHub with a history. We can roll back in one click if something breaks." },
  { title: "Easier to grow", body: "New sections, products and tools are added as components, so the site can grow without rebuilding it." },
  { title: "Reviewed before it goes live", body: "Changes are previewed on a live link before they reach customers." },
];

const next: { title: string; body: string }[] = [
  { title: "Warranty registration", body: "The old site has a Register Warranty page. The new site doesn't have one yet." },
  { title: "About and Why Trust", body: "The old site has About, Who is Winch-In and Why Trust MCC and Runva pages. These need to be rebuilt." },
  { title: "Current promotions", body: "The old site has a promotions page. We can bring it across once the offers are confirmed." },
  { title: "Product pages", body: "Product pages still use the older styling. They can be restyled next." },
];

export default function ComparePage() {
  return (
    <div className="bg-neutral-950 px-6 py-10 text-white md:px-16 md:py-14">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-red-500">Winch-In website</p>
          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight md:text-6xl">Old site vs new site</h1>
        </div>
        <p className="max-w-md text-neutral-400">Same products, same brand. The new site helps a customer find the right part in seconds and gives us a faster, safer platform.</p>
      </header>

      <section className="mt-10">
        <h2 className="font-display text-3xl font-bold">What changes</h2>
        <div className="mt-5 overflow-hidden rounded-3xl ring-1 ring-white/10">
          <table className="w-full text-left text-base">
            <thead className="bg-white/5 text-sm uppercase tracking-widest text-neutral-400">
              <tr>
                <th className="w-1/5 px-6 py-4 font-semibold">Area</th>
                <th className="w-2/5 px-6 py-4 font-semibold">Old site (WordPress)</th>
                <th className="w-2/5 px-6 py-4 font-semibold text-red-500">New site (Next.js)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.area} className="border-t border-white/10">
                  <td className="px-6 py-4 font-semibold">{r.area}</td>
                  <td className="px-6 py-4 text-neutral-400">{r.old}</td>
                  <td className="px-6 py-4">{r.neu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl font-bold">Why Next.js</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {why.map((w) => (
            <li key={w.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <p className="font-display text-xl font-bold">{w.title}</p>
              <p className="mt-2 text-neutral-400">{w.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl bg-red-600 p-8">
          <h2 className="font-display text-3xl font-bold">Still to bring across</h2>
          <p className="mt-2 text-white/85">Honest list. These exist on the old site and not yet on the new one.</p>
          <ul className="mt-6 space-y-5">
            {next.map((n) => (
              <li key={n.title}>
                <p className="font-semibold">{n.title}</p>
                <p className="text-sm text-white/85">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
          <h2 className="font-display text-3xl font-bold">What the new site does on day one</h2>
          <ul className="mt-6 space-y-4 text-neutral-300">
            <li>Find parts by vehicle in three taps.</li>
            <li>Show importer price beside retail for the MCC bar.</li>
            <li>Offer complete builds: bar, winch and recovery in one order.</li>
            <li>Keep WhatsApp and Click and Collect one tap away on phones.</li>
            <li>Show live opening status, so customers know if we are open.</li>
          </ul>
        </div>
      </section>

      <p className="mt-12 text-sm text-neutral-500">Preview for the boardroom. Figures and claims on the site still need Winch-In&apos;s confirmation before launch.</p>
    </div>
  );
}
