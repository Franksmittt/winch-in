import { site, whatsappLink } from "@/data/site";

export const shopLinks = [
  { label: "All products", href: "/shop" },
  { label: "Armour", href: "/shop?group=bullbars" },
  { label: "Winches", href: "/shop?kind=Winch" },
  { label: "Overlanding", href: "/shop?group=overlanding" },
];

export const helpLinks = [
  { label: "Wholesale and trade", href: "/wholesale" },
  { label: "Fitment centres", href: "/#fitment" },
  { label: "Find parts for my vehicle", href: "/#garage" },
];

export const whatsappHref = whatsappLink("Hi Winch-In");
export const mailHref = `mailto:${site.email}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
export const legal = `\u00A9 2026 ${site.name}. All prices include 15% VAT.`;
export const financeNote = "Finance figures are indicative estimates, subject to credit approval.";
