import type { Metadata } from "next";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = { title: "B2B Wholesale" };

export default function Wholesale() {
  const msg =
    "Hi Winch-In, I would like to open a trade account.\nBusiness or fitment centre name:\nTown and province:\nCIPC or VAT number:\nCore brands we fit:";
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold text-slate-900">B2B Wholesale</h1>
      <p className="mt-4 text-base text-slate-700">
        Winch-In supplies registered fitment centres, 4x4 dealers and fleet buyers across South Africa. Trade pricing and the dealer portal are being built. Until then, send us your details and the Alrode team will set up your account.
      </p>
      <ul className="mt-6 list-disc space-y-1 pl-6 text-base text-slate-700">
        <li>Business or fitment centre name</li>
        <li>Town and province</li>
        <li>CIPC or VAT number</li>
        <li>Core brands you fit today</li>
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={whatsappLink(msg)} className="flex h-12 items-center bg-green-700 px-6 text-base font-bold text-white hover:bg-green-800">
          Apply on WhatsApp
        </a>
        <a href={`mailto:${site.email}`} className="flex h-12 items-center border border-slate-500 px-6 text-base font-semibold text-slate-900 hover:bg-slate-50">
          Email {site.email}
        </a>
      </div>
    </div>
  );
}
