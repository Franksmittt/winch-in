import type { ReactNode } from "react";

/** Native select (keeps the OS picker on phones) with a custom chevron. Style comes from the caller. */
export default function Select({
  id,
  value,
  onChange,
  disabled,
  className = "",
  children,
  label,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  label: string;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full cursor-pointer appearance-none truncate pr-9 outline-none disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      >
        {children}
      </select>
      <svg viewBox="0 0 20 20" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-current opacity-60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m5 8 5 5 5-5" />
      </svg>
    </div>
  );
}
