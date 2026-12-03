import type { Metadata } from "next";
import FooterDark from "@/components/modern/footers/FooterDark";
import FooterLight from "@/components/modern/footers/FooterLight";
import FooterStrip from "@/components/modern/footers/FooterStrip";

export const metadata: Metadata = { title: "Footer options", robots: { index: false } };

const options = [
  { id: "black", name: "Option 1: Black", note: "Classic four columns on black, like the trust strip. Brand and WhatsApp, shop, help, and visit details.", node: <FooterDark /> },
  { id: "light", name: "Option 2: Light", note: "Classic four columns on light grey with dark text. The visit details sit in a white card like the cards on the page. This is the one live now.", node: <FooterLight /> },
  { id: "strip", name: "Option 3: Contact strip", note: "A dark strip across the top with WhatsApp, email and address, then the logo, links and opening hours on white.", node: <FooterStrip /> },
];

export default function FooterOptionsPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950">Footer options</h1>
        <p className="mt-2 text-sm text-neutral-600">Same links and details in all three. The open or closed line uses South African time. Tell me which one you like.</p>
      </div>
      {options.map((o) => (
        <section key={o.id} aria-labelledby={`${o.id}-label`} className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-5">
            <h2 id={`${o.id}-label`} className="font-display text-xl font-bold text-neutral-950">{o.name}</h2>
            <p className="mt-1 text-sm text-neutral-600">{o.note}</p>
          </div>
          {o.node}
        </section>
      ))}
    </div>
  );
}
