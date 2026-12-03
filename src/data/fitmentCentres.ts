/**
 * PLACEHOLDER DIRECTORY. Only workshops named in the Digital Audit are listed, and every one still needs Steve's confirmation
 * (current trading status, airbag and sensor calibration capability, phone number) before launch.
 * Do not add workshops here without that check: the page promises "fits your bar correctly".
 */

export const provinces = ["Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Free State", "Mpumalanga", "Limpopo", "North West", "Northern Cape"] as const;
export type Province = (typeof provinces)[number];

export type Centre = { name: string; town: string; province: Province; role: "Warehouse and fitment" | "Fitment partner" | "Reseller"; note?: string };

export const centres: Centre[] = [
  { name: "Winch-In Alrode", town: "Alrode, Alberton", province: "Gauteng", role: "Warehouse and fitment", note: "Click and Collect and fitment bookings" },
  { name: "Alpha Accessories", town: "Centurion", province: "Gauteng", role: "Fitment partner" },
  { name: "4less", town: "Pretoria", province: "Gauteng", role: "Reseller" },
  { name: "Mr 4x4 And More", town: "Bronkhorstspruit", province: "Gauteng", role: "Fitment partner" },
];
