import { site } from "@/data/site";
import Logo from "../Logo";
import FooterList from "./FooterList";
import OpenStatus from "./OpenStatus";
import { financeNote, helpLinks, legal, mailHref, mapsHref, shopLinks, whatsappHref } from "./data";

/** Option 1, Black. Classic four column footer on black, matching the dark trust strip. */
export default function FooterDark() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-12">
        <div>
          <Logo className="h-16" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.tagline}. Direct stock from our Alrode warehouse.</p>
          <a href={whatsappHref} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-red-600 hover:text-white">
            WhatsApp {site.phoneDisplay}
          </a>
          <p className="mt-4 text-sm">
            <a href={mailHref} className="hover:text-white">
              {site.email}
            </a>
          </p>
        </div>

        <FooterList title="Shop" links={shopLinks} />
        <FooterList title="Help" links={helpLinks} />

        <div>
          <h2 className="text-sm font-semibold text-white">Visit us</h2>
          <address className="mt-4 text-sm not-italic leading-relaxed">
            {site.address.unit}
            <br />
            {site.address.street}
            <br />
            {site.address.suburb}
          </address>
          <OpenStatus dark className="mt-3 text-white" />
          <ul className="mt-3 space-y-1.5 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 sm:max-w-56">
                <span>{h.days}</span>
                <span className="text-white">{h.time}</span>
              </li>
            ))}
          </ul>
          <a href={mapsHref} className="mt-4 inline-block text-sm font-semibold text-white underline-offset-4 hover:text-red-400 hover:underline">
            Get directions
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-neutral-500 md:flex-row md:justify-between">
          <p>{legal}</p>
          <p>{financeNote}</p>
        </div>
      </div>
    </footer>
  );
}
