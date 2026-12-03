"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { NavGroup } from "@/data/navigation";

export function Svg({ children, className = "h-5 w-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

export const CartIcon = () => (
  <Svg>
    <path d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Zm3.5 0a3.5 3.5 0 1 1 7 0" />
  </Svg>
);

export const UserIcon = () => (
  <Svg>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </Svg>
);

export const SearchIcon = () => (
  <Svg>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Svg>
);

export const CarIcon = () => (
  <Svg>
    <path d="M5 16v-4l2-5h10l2 5v4M5 16h14M5 16v2.5M19 16v2.5" />
    <circle cx="7.5" cy="13.5" r=".6" fill="currentColor" />
    <circle cx="16.5" cy="13.5" r=".6" fill="currentColor" />
  </Svg>
);

export function MenuIcon({ open }: { open: boolean }) {
  return <Svg>{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</Svg>;
}

/** Icon button with an optional count badge (hidden at zero). */
export function IconBtn({
  label,
  onClick,
  badge,
  className = "",
  children,
}: {
  label: string;
  onClick?: () => void;
  badge?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100 ${className}`}
    >
      {children}
      {badge ? (
        <span aria-hidden className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold text-white">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

/** Desktop mega menu. Opens on hover or keyboard focus, closes on leave or Escape. */
export function MegaNav({ groups, className = "" }: { groups: NavGroup[]; className?: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <ul
      className={`flex items-center gap-7 ${className}`}
      onMouseLeave={() => setOpenId(null)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpenId(null);
      }}
    >
      {groups.map((g) => (
        <li key={g.id} onMouseEnter={() => setOpenId(g.id)}>
          <Link
            href={g.href}
            onFocus={() => setOpenId(g.id)}
            className={`inline-flex h-11 items-center text-sm font-medium transition-colors ${openId === g.id ? "text-red-600" : "text-neutral-800 hover:text-red-600"}`}
          >
            {g.label}
          </Link>
          {openId === g.id ? (
            <div className="absolute inset-x-0 top-full z-50 border-t border-neutral-200 bg-white shadow-2xl">
              <div
                className="mx-auto grid max-w-7xl gap-10 px-4 py-10"
                style={{ gridTemplateColumns: `repeat(${Math.min(g.columns.length, 4)}, minmax(0, 1fr))` }}
              >
                {g.columns.map((c) => (
                  <div key={c.heading}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{c.heading}</p>
                    <ul className="mt-4 space-y-2.5">
                      {c.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className="text-sm text-neutral-800 hover:text-red-600">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="flex items-end">
                  <Link href={g.href} className="inline-flex h-11 items-center rounded-full bg-neutral-950 px-6 text-sm font-medium text-white hover:bg-red-600">
                    Shop all {g.label.toLowerCase()}
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** Full-width list for small screens. */
export function MobileMenu({
  open,
  groups,
  extra = [],
  onNavigate,
}: {
  open: boolean;
  groups: NavGroup[];
  extra?: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  if (!open) return null;
  const links = [...groups.map((g) => ({ label: g.label, href: g.href })), ...extra];
  return (
    <nav aria-label="Mobile" className="border-t border-neutral-200 bg-white lg:hidden">
      <ul className="mx-auto max-w-7xl px-4 py-2">
        {links.map((l) => (
          <li key={l.label} className="border-b border-neutral-100 last:border-0">
            <Link href={l.href} onClick={onNavigate} className="flex min-h-12 items-center text-base font-medium text-neutral-900">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
