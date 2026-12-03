"use client";

import { useState } from "react";
import { whatsappLink } from "@/data/site";

/** Closing call to action. Sends the vehicle to the sales WhatsApp line, which is the real conversion step. */
export default function AskCta() {
  const [vehicle, setVehicle] = useState("");
  const href = whatsappLink(vehicle.trim() ? `Hi Winch-In, what fits my ${vehicle.trim()}?` : "Hi Winch-In, I need help finding the right bar or winch.");
  return (
    <section id="fitment" aria-labelledby="ask-title" className="scroll-mt-40 rounded-3xl bg-red-600 px-8 py-12 text-white md:px-14 md:py-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 id="ask-title" className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Not sure what fits your bakkie?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-red-50">Send us the make, model and year. We confirm the bar, the bumper cut and the fitting time before you order.</p>
        </div>
        <form
          className="flex w-full max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(href, "_blank", "noopener");
          }}
        >
          <label htmlFor="ask-vehicle" className="sr-only">
            Your vehicle make, model and year
          </label>
          <input
            id="ask-vehicle"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="e.g. 2022 Toyota Hilux Legend"
            className="h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-sm text-neutral-950 outline-none placeholder:text-neutral-500 focus:ring-2 focus:ring-neutral-950"
          />
          <button type="submit" className="h-12 shrink-0 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800">
            Ask on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
