"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { makes, toGarageVehicle } from "@/data/vehicles";
import { useStore } from "@/context/StoreContext";

// Native selects keep the OS picker on phones. slate-500 border clears 3:1 non-text contrast outdoors.
const selectClass =
  "h-12 w-full border border-slate-500 bg-white px-3 text-base text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600";

export default function VehicleSelector({ id: idProp }: { id?: string }) {
  const router = useRouter();
  const { vehicle, setVehicle } = useStore();
  const uid = useId();
  const [make, setMake] = useState(vehicle?.make ?? "");
  const [model, setModel] = useState(vehicle?.model ?? "");
  const [series, setSeries] = useState(vehicle?.series ?? "");

  const models = makes.find((m) => m.id === make)?.models ?? [];
  const seriesList = models.find((m) => m.id === model)?.series ?? [];
  const ready = Boolean(make && model && series);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = toGarageVehicle(make, model, series);
    if (!v) return;
    setVehicle(v);
    router.push(`/shop?make=${v.make}&model=${v.model}&series=${v.series}`);
  }

  return (
    <form
      id={idProp}
      onSubmit={submit}
      aria-label="Shop by vehicle"
      className="grid gap-3 border border-slate-200 bg-white p-4 text-slate-900 shadow-lg sm:grid-cols-3"
    >
      <div>
        <label htmlFor={`${uid}-make`} className="mb-1 block text-sm font-semibold">
          1. Make
        </label>
        <select
          id={`${uid}-make`}
          className={selectClass}
          value={make}
          onChange={(e) => {
            setMake(e.target.value);
            setModel("");
            setSeries("");
            // focus moves straight to the model step
            requestAnimationFrame(() => document.getElementById(`${uid}-model`)?.focus());
          }}
        >
          <option value="">Select make</option>
          {makes.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}-model`} className="mb-1 block text-sm font-semibold">
          2. Model
        </label>
        <select
          id={`${uid}-model`}
          className={selectClass}
          value={model}
          disabled={!make}
          onChange={(e) => {
            setModel(e.target.value);
            setSeries("");
            requestAnimationFrame(() => document.getElementById(`${uid}-series`)?.focus());
          }}
        >
          <option value="">Select model</option>
          {models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}-series`} className="mb-1 block text-sm font-semibold">
          3. Year or series
        </label>
        <select id={`${uid}-series`} className={selectClass} value={series} disabled={!model} onChange={(e) => setSeries(e.target.value)}>
          <option value="">Select year or series</option>
          {seriesList.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={!ready}
        className="h-12 bg-amber-500 px-6 text-base font-bold sm:col-span-3 text-slate-900 hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600"
      >
        Find Parts
      </button>
    </form>
  );
}
