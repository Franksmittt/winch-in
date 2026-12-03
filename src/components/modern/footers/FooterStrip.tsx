import { site } from "@/data/site";
import Logo from "../Logo";
import FooterList from "./FooterList";
import OpenStatus from "./OpenStatus";
import { financeNote, helpLinks, legal, mailHref, mapsHref, shopLinks, whatsappHref } from "./data";

const icon = "h-5 w-5";
const chat = (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={icon}>
    <path d="M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
  </svg>
);
const mail = (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={icon}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const pin = (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={icon}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

/** Option 3, Contact strip. A dark strip like the trust row with WhatsApp, email and address, then a white link area. */
export default function FooterStrip() {
  return (
    <footer className="bg-white text-neutral-600">
      <div className="bg-neutral-950 text-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 px-4 md:grid-cols-3">
          <li>
            <a href={whatsappHref} className="group flex items-center gap-4 py-6 md:pr-6">
              <Badge>{chat}</Badge>
              <span className="min-w-0">
                <span className="block text-sm text-neutral-400">WhatsApp</span>
                <span className="block font-display text-xl font-bold group-hover:text-red-500">{site.phoneDisplay}</span>
              </span>
            </a>
          </li>
          <li className="border-white/10 md:border-l">
            <a href={mailHref} className="group flex items-center gap-4 py-6 md:px-6">
              <Badge>{mail}</Badge>
              <span className="min-w-0">
                <span className="block text-sm text-neutral-400">Email</span>
                <span className="block truncate font-display text-xl font-bold group-hover:text-red-500">{site.email}</span>
              </span>
            </a>
          </li>
          <li className="border-white/10 md:border-l">
            <a href={mapsHref} className="group flex items-center gap-4 py-6 md:pl-6">
              <Badge>{pin}</Badge>
              <span className="min-w-0">
                <span className="block text-sm text-neutral-400">Visit us, Alrode</span>
                <span className="block font-display text-xl font-bold group-hover:text-red-500">{site.addressShort.replace(", Alrode, Alberton", "")}</span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12">
        <div>
          <Logo className="h-16" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.tagline}. Direct stock from our Alrode warehouse.</p>
        </div>
        <FooterList title="Shop" links={shopLinks} titleClass="text-neutral-950" linkClass="text-neutral-600 hover:text-red-600" />
        <FooterList title="Help" links={helpLinks} titleClass="text-neutral-950" linkClass="text-neutral-600 hover:text-red-600" />
        <div>
          <h2 className="text-sm font-semibold text-neutral-950">Opening hours</h2>
          <OpenStatus className="mt-4 text-neutral-950" />
          <ul className="mt-3 space-y-1.5 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 sm:max-w-56">
                <span>{h.days}</span>
                <span className="font-medium text-neutral-950">{h.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed">
            {site.address.unit}, {site.address.street}, {site.address.suburb}
          </p>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-neutral-500 md:flex-row md:justify-between">
          <p>{legal}</p>
          <p>{financeNote}</p>
        </div>
      </div>
    </footer>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-red-500">{children}</span>;
}
