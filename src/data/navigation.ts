export type NavLink = { label: string; href: string };
export type NavColumn = { heading: string; links: NavLink[] };
export type NavGroup = { id: string; label: string; href: string; columns: NavColumn[] };

const q = (params: Record<string, string>) => "/shop?" + new URLSearchParams(params).toString();

export const megaGroups: NavGroup[] = [
  {
    id: "bullbars",
    label: "Bullbars & Armour",
    href: q({ group: "bullbars" }),
    columns: [
      {
        heading: "MCC front bars",
        links: [
          { label: "Post Type", href: q({ kind: "Front Bar / Bullbar", style: "Post Type" }) },
          { label: "Phoenix", href: q({ kind: "Front Bar / Bullbar", style: "Phoenix" }) },
          { label: "Rocker", href: q({ kind: "Front Bar / Bullbar", style: "Rocker" }) },
          { label: "Pegasus, steel and alloy", href: q({ kind: "Front Bar / Bullbar", style: "Pegasus" }) },
          { label: "Africa Bar", href: q({ kind: "Front Bar / Bullbar", style: "Africa" }) },
        ],
      },
      {
        heading: "Rear and side",
        links: [
          { label: "Rear bumpers and wheel carriers", href: q({ kind: "Rear Bar / Bumper" }) },
          { label: "Twisted side steps", href: q({ q: "side steps" }) },
          { label: "Nudge, sports and styling bars", href: q({ kind: "Nudge / Sports / Side / Tow Bars" }) },
        ],
      },
      {
        heading: "Protection and extras",
        links: [
          { label: "Bash plates and recovery points", href: q({ kind: "Side & Underbody Protection" }) },
          { label: "Snorkels", href: q({ kind: "Snorkel" }) },
          { label: "All bullbars and armour", href: q({ group: "bullbars" }) },
        ],
      },
    ],
  },
  {
    id: "winches",
    label: "Winches & Spares",
    href: q({ group: "winches" }),
    columns: [
      {
        heading: "Runva winches",
        links: [
          { label: "Adventure Series IP67", href: q({ kind: "Winch", q: "Adventure" }) },
          { label: "12V electric, 3,500 to 13,000 lb", href: q({ kind: "Winch", q: "12V" }) },
          { label: "24V commercial", href: q({ kind: "Winch", q: "24V" }) },
          { label: "Hydraulic industrial", href: q({ kind: "Winch", q: "Hydraulic" }) },
        ],
      },
      {
        heading: "Alrode spares wall",
        links: [
          { label: "Control boxes", href: q({ q: "control box" }) },
          { label: "Motors", href: q({ q: "motor" }) },
          { label: "Synthetic ropes", href: q({ q: "rope" }) },
          { label: "Remotes", href: q({ q: "remote" }) },
          { label: "All spares", href: q({ kind: "Winch Spares & Accessories" }) },
        ],
      },
      {
        heading: "Recovery",
        links: [
          { label: "Recovery gear", href: q({ kind: "Recovery Gear" }) },
          { label: "Shackles", href: q({ q: "shackle" }) },
          { label: "Snatch blocks", href: q({ q: "snatch" }) },
        ],
      },
    ],
  },
  {
    id: "overlanding",
    label: "Overlanding & Camping",
    href: q({ group: "overlanding" }),
    columns: [
      {
        heading: "Sleep and shade",
        links: [
          { label: "Wild Land rooftop tents", href: q({ kind: "Rooftop Tent" }) },
          { label: "Awnings and camp gear", href: q({ kind: "Camping Gear & RTT Accessories" }) },
          { label: "Predator roof racks and trays", href: q({ kind: "Roof Rack / Load Bed" }) },
        ],
      },
      {
        heading: "Cook and cool",
        links: [
          { label: "Flex dual-zone fridges", href: q({ kind: "Fridge / Freezer" }) },
        ],
      },
      {
        heading: "Light and ride",
        links: [
          { label: "W-Spotties LED lighting", href: q({ kind: "Lighting" }) },
          { label: "Tough Dog suspension", href: q({ kind: "Suspension" }) },
        ],
      },
    ],
  },
];

export const topLinks: NavLink[] = [
  { label: "Shop by Vehicle", href: "/#garage" },
  ...megaGroups.map((g) => ({ label: g.label, href: g.href })),
  { label: "B2B Wholesale", href: "/wholesale" },
  { label: "Fitment Centres", href: "/#fitment" },
];
