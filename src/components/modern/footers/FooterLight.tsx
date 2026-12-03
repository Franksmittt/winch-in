import { site } from "@/data/site";
import Logo from "../Logo";
import FooterList from "./FooterList";
import OpenStatus from "./OpenStatus";
import { financeNote, helpLinks, legal, mailHref, mapsHref, shopLinks, whatsappHref } from "./data";

/** Option 2, Light. Grey footer with dark text and a white visit card, like the grey cards used on the page. */
export default function FooterLight() {
  const title = "text-neutral-950";
  const link = "text-neutral-600 hover:text-red-600";
  return (
    <footer className="border-t border-neutral-200 bg-neutral-100 text-neutral-600">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.4fr] lg:gap-12">
        <div>
          <Logo className="h-16" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.tagline}. Direct stock from our Alrode warehouse.</p>
          <a href={whatsappHref} className="mt-6 inline-flex items-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600">
            WhatsApp {site.phoneDisplay}
          </a>
          <p className="mt-4 text-sm">
            <a href={mailHref} className="font-medium text-neutral-950 hover:text-red-600">
              {site.email}
            </a>
          </p>
        </div>

        <FooterList title="Shop" links={shopLinks} titleClass={title} linkClass={link} />
        <FooterList title="Help" links={helpLinks} titleClass={title} linkClass={link} />

        <div className="rounded-3xl bg-white p-6 ring-1 ring-neutral-200">
          <h2 className="text-sm font-semibold text-neutral-950">Visit us</h2>
          <address className="mt-3 text-sm not-italic leading-relaxed">
            {site.address.unit}, {site.address.street}, {site.address.suburb}
          </address>
          <OpenStatus className="mt-3 text-neutral-950" />
          <ul className="mt-3 space-y-1.5 border-t border-neutral-200 pt-3 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="font-medium text-neutral-950">{h.time}</span>
              </li>
            ))}
          </ul>
          <a href={mapsHref} className="mt-4 inline-block text-sm font-semibold text-neutral-950 underline-offset-4 hover:text-red-600 hover:underline">
            Get directions
          </a>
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
