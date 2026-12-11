"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Mode = "dimensions" | "area";

const COMMON_PITCHES = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "12"];

function fmt(n: number, dp = 4): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return parseFloat(n.toFixed(dp)).toLocaleString("en-US", { maximumFractionDigits: dp });
}

/** Parses a non-negative number; "" → fallback; invalid → NaN. */
function num(v: string, fallback: number | null = null): number | null {
  if (v.trim() === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

export function RoofingCalculatorWidget() {
  const [mode, setMode] = useState<Mode>("dimensions");
  const [length, setLength] = useState("38");
  const [width, setWidth] = useState("28");
  const [overhang, setOverhang] = useState("1");
  const [footprint, setFootprint] = useState("1200");
  const [pitch, setPitch] = useState("6");
  const [waste, setWaste] = useState("10");
  const [bundlesPerSquare, setBundlesPerSquare] = useState("3");
  const [price, setPrice] = useState("");

  let error: string | null = null;
  let plan = 0;
  let planWorking = "";

  if (mode === "dimensions") {
    const l = num(length);
    const w = num(width);
    const o = num(overhang, 0);
    if (l === null || w === null) error = "Enter the length and width of the building.";
    else if (Number.isNaN(l) || Number.isNaN(w) || Number.isNaN(o as number)) error = "Enter valid numbers only.";
    else if (l <= 0 || w <= 0) error = "Length and width must be greater than 0.";
    else if ((o as number) < 0) error = "Overhang cannot be negative.";
    else {
      const ov = o as number;
      const L = l + 2 * ov;
      const W = w + 2 * ov;
      plan = L * W;
      planWorking =
        ov > 0
          ? `Footprint with overhang: (${fmt(l)} + 2 × ${fmt(ov)}) × (${fmt(w)} + 2 × ${fmt(ov)}) = ${fmt(L)} × ${fmt(W)} = ${fmt(plan)} sq ft`
          : `Footprint: ${fmt(l)} × ${fmt(w)} = ${fmt(plan)} sq ft`;
    }
  } else {
    const a = num(footprint);
    if (a === null) error = "Enter the roof footprint area in square feet.";
    else if (Number.isNaN(a)) error = "Enter valid numbers only.";
    else if (a <= 0) error = "Footprint area must be greater than 0.";
    else {
      plan = a;
      planWorking = `Footprint: ${fmt(a)} sq ft`;
    }
  }

  const rise = num(pitch);
  if (!error) {
    if (rise === null) error = "Enter the roof pitch (rise in inches per 12 inches of run).";
    else if (Number.isNaN(rise) || rise < 0) error = "Pitch must be a number of 0 or more.";
    else if (rise > 48) error = "Pitch looks too steep. Enter the rise per 12 in of run, e.g. 6 for a 6/12 roof.";
  }
  const wasteNum = num(waste, 0);
  if (!error && (Number.isNaN(wasteNum as number) || (wasteNum as number) < 0)) error = "Waste must be 0% or more.";
  const bps = num(bundlesPerSquare, 3);
  if (!error && (Number.isNaN(bps as number) || (bps as number) <= 0)) error = "Bundles per square must be greater than 0.";
  const priceNum = num(price);
  if (!error && priceNum !== null && (Number.isNaN(priceNum) || priceNum < 0)) error = "Price per square must be 0 or more.";

  const r = rise ?? 0;
  const factor = Math.sqrt(1 + (r / 12) ** 2);
  const angle = (Math.atan(r / 12) * 180) / Math.PI;
  const roofArea = plan * factor;
  const withWaste = roofArea * (1 + (wasteNum ?? 0) / 100);
  const squares = withWaste / 100;
  const bundles = Math.ceil(squares * (bps ?? 3) - 1e-9);

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the building size (or the footprint area) and the roof pitch to get the roof surface area, roofing squares,
        shingle bundles and an optional cost estimate.
      </p>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Input mode">
        {(
          [
            ["dimensions", "Length × width"],
            ["area", "Footprint area"],
          ] as [Mode, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={mode === id}
            onClick={() => setMode(id)}
            className={`rounded-lg border px-3 py-1.5 text-sm ${
              mode === id
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-300 dark:border-zinc-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "dimensions" ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Building length (ft)</span>
            <input className={inputClass} inputMode="decimal" value={length} onChange={(e) => setLength(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Building width (ft)</span>
            <input className={inputClass} inputMode="decimal" value={width} onChange={(e) => setWidth(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Eave overhang (ft, each side)</span>
            <input className={inputClass} inputMode="decimal" value={overhang} onChange={(e) => setOverhang(e.target.value)} />
          </label>
        </div>
      ) : (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Footprint area incl. overhangs (sq ft)</span>
          <input className={inputClass} inputMode="decimal" value={footprint} onChange={(e) => setFootprint(e.target.value)} />
        </label>
      )}

      <div className="space-y-2">
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Roof pitch (rise in inches per 12 in run)</span>
          <input className={inputClass} inputMode="decimal" value={pitch} onChange={(e) => setPitch(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-1.5" aria-label="Common pitches">
          {COMMON_PITCHES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPitch(p)}
              className={`rounded-md border px-2 py-1 font-mono text-xs ${
                pitch === p ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-300 dark:border-zinc-700"
              }`}
            >
              {p}/12
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Waste (%)</span>
          <input className={inputClass} inputMode="decimal" value={waste} onChange={(e) => setWaste(e.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Bundles per square</span>
          <input className={inputClass} inputMode="decimal" value={bundlesPerSquare} onChange={(e) => setBundlesPerSquare(e.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Price per square (optional)</span>
          <input className={inputClass} inputMode="decimal" placeholder="e.g. 450" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
      </div>

      {error ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : (
        <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Roof area</div>
              <div className="font-mono text-2xl font-semibold">{fmt(roofArea, 2)} sq ft</div>
              <div className="text-xs text-zinc-500">{fmt(roofArea * 0.09290304, 2)} m² · before waste</div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Roofing squares</div>
              <div className="font-mono text-2xl font-semibold">{fmt(squares, 2)}</div>
              <div className="text-xs text-zinc-500">{fmt(withWaste, 2)} sq ft incl. {fmt(wasteNum ?? 0)}% waste</div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Shingle bundles</div>
              <div className="font-mono text-2xl font-semibold">{bundles.toLocaleString("en-US")}</div>
              <div className="text-xs text-zinc-500">
                {fmt(squares, 4)} × {fmt(bps ?? 3)}, rounded up
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Estimated cost</div>
              {priceNum !== null ? (
                <>
                  <div className="font-mono text-2xl font-semibold">
                    ${(squares * priceNum).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {fmt(squares, 4)} squares × ${fmt(priceNum)}
                  </div>
                </>
              ) : (
                <div className="text-sm text-zinc-500">Enter a price per square to estimate cost.</div>
              )}
            </div>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-mono">{planWorking}</p>
            <p className="font-mono">
              Pitch {fmt(r)}/12 = {fmt(angle, 2)}° · factor √(1 + ({fmt(r)} ÷ 12)²) = {fmt(factor, 6)}
            </p>
            <p className="font-mono">
              Roof area: {fmt(plan)} × {fmt(factor, 6)} = {fmt(roofArea, 2)} sq ft
            </p>
            <p className="font-mono">
              With waste: {fmt(roofArea, 2)} × {fmt(1 + (wasteNum ?? 0) / 100)} = {fmt(withWaste, 2)} sq ft = {fmt(squares, 4)} squares
            </p>
            <p className="text-zinc-600 dark:text-zinc-400">1 roofing square = 100 sq ft · most asphalt shingles come 3 bundles per square</p>
          </div>
        </div>
      )}
    </div>
  );
}
