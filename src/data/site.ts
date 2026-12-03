// Single source of truth for business details used across the storefront.
// TODO(confirm with Steve van Zyl before launch):
//  1. Unit number: N03 (2025 directories) vs N02 (2020 move notice).
//  2. Primary sales WhatsApp line: +27 82 375 6051 (live site) vs +27 61 227 1846 (draft notes).
//  3. Whether the certification can be stated as "ADR69" (live product pages only say "Airbag & ADR compatible").

export const site = {
  name: "Winch-In (Pty) Ltd",
  shortName: "Winch-In",
  tagline: "Sole SA importer of MCC 4x4 steel armour and Runva winches",
  url: "https://winch-in.co.za",
  email: "orders@winch-in.co.za",
  phoneDisplay: "+27 82 375 6051",
  phoneTel: "+27823756051",
  whatsappNumber: "27823756051",
  address: {
    unit: "Xtraspace, Unit N03",
    street: "4 Combrinck Street",
    suburb: "Alrode, Alberton",
    province: "Gauteng",
    postalCode: "1451",
  },
  addressShort: "4 Combrinck St, Alrode, Alberton",
  hours: [
    { days: "Mon to Thu", time: "08:00 to 16:30" },
    { days: "Fri", time: "08:00 to 14:00" },
    { days: "Sat and Sun", time: "Closed" },
  ],
  hoursShort: "Mon to Thu 08:00 to 16:30 | Fri 08:00 to 14:00",
  mapsQuery: "4 Combrinck Street, Alrode, Alberton, 1451, South Africa",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
