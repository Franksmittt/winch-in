"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { makes, toGarageVehicle } from "@/data/vehicles";
import { useStore } from "@/context/StoreContext";

/** Shared state for the three finder layouts: make, model, series, live count and submit. */
export function useFinder(counts: Record<string, number>) {
  const router = useRouter();
  const { vehicle, setVehicle } = useStore();
  const [make, setMakeState] = useState(vehicle?.make ?? "");
  const [model, setModelState] = useState(vehicle?.model ?? "");
  const [series, setSeries] = useState(vehicle?.series ?? "");

  const mk = makes.find((m) => m.id === make);
  const models = mk?.models ?? [];
  const md = models.find((m) => m.id === model);
  const seriesList = md?.series ?? [];
  const sr = seriesList.find((s) => s.id === series);
  const ready = Boolean(mk && md && sr);
  const count = ready ? (counts[`${make}/${model}/${series}`] ?? 0) : null;
  const label = ready ? `${mk!.label} ${sr!.label}` : null;

  function setMake(v: string) {
    setMakeState(v);
    setModelState("");
    setSeries("");
  }
  function setModel(v: string) {
    setModelState(v);
    setSeries("");
  }
  function reset(from: 0 | 1 | 2) {
    if (from === 0) setMake("");
    else if (from === 1) setModel("");
    else setSeries("");
  }
  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const v = toGarageVehicle(make, model, series);
    if (!v) return;
    setVehicle(v);
    router.push(`/shop?make=${v.make}&model=${v.model}&series=${v.series}`);
  }

  return { makes, make, model, series, models, seriesList, mk, md, sr, ready, count, label, setMake, setModel, setSeries, reset, submit };
}
