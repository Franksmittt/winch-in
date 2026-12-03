import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

export type TrustItem = {
  /** One or two words. Used as the heading. */
  title: string;
  /** One short line. Kept short so every item sits on the same number of lines. */
  line: string;
  /** Big word for the typographic variant. */
  big: string;
  icon: ReactNode;
};

/** Four facts, each one checkable. Same copy in all three layouts so only the design changes. */
export const trustItems: TrustItem[] = [
  {
    title: "Importer pricing",
    line: "Direct from the sole SA importer",
    big: "Direct",
    icon: (
      <Icon>
        <path d="M3 12.2V4a1 1 0 0 1 1-1h8.2a1 1 0 0 1 .7.3l7.8 7.8a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0L3.3 12.9a1 1 0 0 1-.3-.7Z" />
        <circle cx="8" cy="8" r="1.4" />
      </Icon>
    ),
  },
  {
    title: "Runva warranty",
    line: "5 year electrical, lifetime mechanical",
    big: "5 year",
    icon: (
      <Icon>
        <path d="M12 3 5 6v5.5c0 4.3 2.9 8 7 9.5 4.1-1.5 7-5.2 7-9.5V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
  },
  {
    title: "Click and Collect",
    line: "Free in Alrode, Alberton",
    big: "Free",
    icon: (
      <Icon>
        <path d="M3 8.5 12 4l9 4.5v9L12 22l-9-4.5v-9Z" />
        <path d="M3 8.5 12 13l9-4.5M12 13v9" />
      </Icon>
    ),
  },
  {
    title: "Fitment network",
    line: "Partner fitment centres nationwide",
    big: "Nationwide",
    icon: (
      <Icon>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </Icon>
    ),
  },
];
