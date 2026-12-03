import type { GarageVehicle } from "@/data/vehicles";

// Shared by the server layout (cookie read) and the client store (cookie write), so it must not be a "use client" module.
export const GARAGE_COOKIE = "winchin_garage";

export function parseGarage(raw: string | undefined | null): GarageVehicle | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(decodeURIComponent(raw));
    if (v && typeof v.make === "string" && typeof v.model === "string" && typeof v.series === "string" && typeof v.label === "string") return v;
  } catch {}
  return null;
}
