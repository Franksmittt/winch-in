"use client";

import { useSyncExternalStore } from "react";

// Mon to Thu 08:00 to 16:30, Fri 08:00 to 14:00, weekend closed (South African time).
const week: Record<string, [number, number] | null> = {
  Mon: [480, 990],
  Tue: [480, 990],
  Wed: [480, 990],
  Thu: [480, 990],
  Fri: [480, 840],
  Sat: null,
  Sun: null,
};
const order = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Returns "open|text" or "closed|text". Primitive string so it is a stable snapshot. */
function compute(): string {
  const parts = new Intl.DateTimeFormat("en-ZA", {
    timeZone: "Africa/Johannesburg",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday").slice(0, 3);
  const mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const today = week[day];
  if (today && mins >= today[0] && mins < today[1]) return `open|Open now, until ${hm(today[1])}`;
  const start = order.indexOf(day);
  for (let i = 0; i < 8; i++) {
    const d = order[(start + i) % 7];
    const h = week[d];
    if (!h) continue;
    if (i === 0 && mins >= h[0]) continue;
    const when = i === 0 ? "today" : i === 1 ? "tomorrow" : d;
    return `closed|Closed now, opens ${when} at ${hm(h[0])}`;
  }
  return "closed|Closed now";
}

function subscribe(cb: () => void) {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
}

/** Live open or closed line. Renders nothing on the server so it never mismatches. */
export default function OpenStatus({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const snap = useSyncExternalStore(subscribe, compute, () => "");
  if (!snap) return <span className={`inline-block h-5 ${className}`} aria-hidden />;
  const [state, text] = snap.split("|");
  const open = state === "open";
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${className}`}>
      <span aria-hidden className={`h-2 w-2 rounded-full ${open ? "bg-emerald-500" : dark ? "bg-neutral-500" : "bg-neutral-400"}`} />
      {text}
    </span>
  );
}
