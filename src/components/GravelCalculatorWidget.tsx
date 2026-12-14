"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Shape = "rectangle" | "circle" | "area";
type PriceUnit = "ton" | "yard";

const DEPTH_PRESETS = ["2", "3", "4", "6", "8", "12"];

const DENSITY_PRESETS: { label: string; value: string }[] = [
  { label: "Typical gravel 1.4", value: "1.4" },
  { label: "Pea gravel 1.35", value: "1.35" },
  { label: "Crushed stone 1.5", value: "1.5" },
];

const CUBIC_YARD_M3 = 0.764554857984;
const SHORT_TON_TONNES = 0.90718474;

function fmt(n: number, dp = 4): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return parseFloat(n.toFixed(dp)).toLocaleString("en-US", { maximumFractionDigits: dp });
}

function money(n: number): string {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Parses a number; "" → fallback; invalid → NaN. */
function num(v: string, fallback: number | null = null): number | null {
  if (v.trim() === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

export function GravelCalculatorWidget() {
  const [shape, setShape] = useState<Shape>("rectangle");
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("10");
  const [diameter, setDiameter] = useState("12");
  const [area, setArea] = useState("200");
  const [depth, setDepth] = useState("4");
  const [extra, setExtra] = useState("10");
  const [density, setDensity] = useState("1.4");
  const [price, setPrice] = useState("");
  const [priceUnit, setPriceUnit] = useState<PriceUnit>("ton");

  let error: string | null = null;
  let plan = 0;
  let planWorking = "";

  if (shape === "rectangle") {
    const l = num(length);
    const w = num(width);
    if (l === null || w === null) error = "Enter the length and width of the area in feet.";
    else if (Number.isNaN(l) || Number.isNaN(w)) error = "Enter valid numbers only.";
    else if (l <= 0 || w <= 0) error = "Length and width must be greater than 0.";
    else {
      plan = l * w;
      planWorking = `Area: ${fmt(l)} × ${fmt(w)} = ${fmt(plan, 2)} sq ft`;
    }
  } else if (shape === "circle") {
    const d = num(diameter);
    if (d === null) error = "Enter the diameter of the circle in feet.";
    else if (Number.isNaN(d)) error = "Enter valid numbers only.";
    else if (d <= 0) error = "Diameter must be greater than 0.";
    else {
      plan = Math.PI * (d / 2) ** 2;
      planWorking = `Area: π × (${fmt(d)} ÷ 2)² = ${fmt(plan, 2)} sq ft`;
    }
  } else {
    const a = num(area);
    if (a === null) error = "Enter the area in square feet.";
    else if (Number.isNaN(a)) error = "Enter valid numbers only.";
    else if (a <= 0) error = "Area must be greater than 0.";
    else {
      plan = a;
      planWorking = `Area: ${fmt(a, 2)} sq ft`;
    }
  }

  const depthIn = num(depth);
  if (!error) {
    if (depthIn === null) error = "Enter the gravel depth in inches.";
    else if (Number.isNaN(depthIn) || depthIn <= 0) error = "Depth must be greater than 0 inches.";
    else if (depthIn > 120) error = "Depth looks too large. Enter the depth in inches, e.g. 4.";
  }
  const extraNum = num(extra, 0);
  if (!error && (Number.isNaN(extraNum as number) || (extraNum as number) < 0)) error = "Extra for compaction and waste must be 0% or more.";
  const dens = num(density);
  if (!error && (dens === null || Number.isNaN(dens) || dens <= 0)) error = "Enter a density greater than 0 tons per cubic yard (1.4 is typical).";
  const priceNum = num(price);
  if (!error && priceNum !== null && (Number.isNaN(priceNum) || priceNum < 0)) error = "Price must be 0 or more.";

  const d = depthIn ?? 0;
  const cubicFeet = plan * (d / 12);
  const cubicYards = cubicFeet / 27;
  const mult = 1 + (extraNum ?? 0) / 100;
  const yardsWithExtra = cubicYards * mult;
  const feetWithExtra = cubicFeet * mult;
  const tons = yardsWithExtra * (dens ?? 1.4);
  const cost = priceNum === null ? null : priceUnit === "ton" ? tons * priceNum : yardsWithExtra * priceNum;

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the size of the area and the depth of gravel to get cubic yards, cubic feet, tons and an optional cost
        estimate.
      </p>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Area shape">
        {(
          [
            ["rectangle", "Rectangle"],
            ["circle", "Circle"],
            ["area", "Known area"],
          ] as [Shape, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={shape === id}
            onClick={() => setShape(id)}
            className={`rounded-lg border px-3 py-1.5 text-sm ${
              shape === id
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-300 dark:border-zinc-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {shape === "rectangle" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Length (ft)</span>
            <input className={inputClass} inputMode="decimal" value={length} onChange={(e) => setLength(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Width (ft)</span>
            <input className={inputClass} inputMode="decimal" value={width} onChange={(e) => setWidth(e.target.value)} />
          </label>
        </div>
      ) : shape === "circle" ? (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Diameter (ft)</span>
          <input className={inputClass} inputMode="decimal" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
        </label>
      ) : (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Area (sq ft)</span>
          <input className={inputClass} inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} />
        </label>
      )}

      <div className="space-y-2">
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Depth (inches)</span>
          <input className={inputClass} inputMode="decimal" value={depth} onChange={(e) => setDepth(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-1.5" aria-label="Common depths">
          {DEPTH_PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setDepth(p)}
              className={`rounded-md border px-2 py-1 font-mono text-xs ${
                depth === p ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-300 dark:border-zinc-700"
              }`}
            >
              {p} in
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Extra for compaction &amp; waste (%)</span>
          <input className={inputClass} inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} />
        </label>
        <div className="space-y-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Density (tons per cubic yard)</span>
            <input className={inputClass} inputMode="decimal" value={density} onChange={(e) => setDensity(e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-1.5" aria-label="Density presets">
            {DENSITY_PRESETS.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setDensity(p.value)}
                className={`rounded-md border px-2 py-1 font-mono text-xs ${
                  density === p.value ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-300 dark:border-zinc-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Price (optional)</span>
          <input className={inputClass} inputMode="decimal" placeholder="e.g. 45" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Price is per</span>
          <select className={inputClass} value={priceUnit} onChange={(e) => setPriceUnit(e.target.value as PriceUnit)}>
            <option value="ton">Ton (2,000 lb)</option>
            <option value="yard">Cubic yard</option>
          </select>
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
              <div className="text-xs uppercase text-zinc-500">Cubic yards</div>
              <div className="font-mono text-2xl font-semibold">{fmt(yardsWithExtra, 2)} yd³</div>
              <div className="text-xs text-zinc-500">
                {fmt(cubicYards, 4)} yd³ before {fmt(extraNum ?? 0)}% extra
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Cubic feet</div>
              <div className="font-mono text-2xl font-semibold">{fmt(feetWithExtra, 2)} ft³</div>
              <div className="text-xs text-zinc-500">{fmt(yardsWithExtra * CUBIC_YARD_M3, 2)} m³</div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Weight</div>
              <div className="font-mono text-2xl font-semibold">{fmt(tons, 2)} tons</div>
              <div className="text-xs text-zinc-500">
                {fmt(Math.round(tons * 2000))} lb · {fmt(tons * SHORT_TON_TONNES, 2)} metric t
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-xs uppercase text-zinc-500">Estimated cost</div>
              {cost !== null ? (
                <>
                  <div className="font-mono text-2xl font-semibold">${money(cost)}</div>
                  <div className="text-xs text-zinc-500">
                    {priceUnit === "ton" ? `${fmt(tons, 4)} tons × $${fmt(priceNum ?? 0)}` : `${fmt(yardsWithExtra, 4)} yd³ × $${fmt(priceNum ?? 0)}`}
                  </div>
                </>
              ) : (
                <div className="text-sm text-zinc-500">Enter a price per ton or per cubic yard to estimate cost.</div>
              )}
            </div>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-mono">{planWorking}</p>
            <p className="font-mono">
              Volume: {fmt(plan, 2)} × ({fmt(d)} ÷ 12) = {fmt(cubicFeet, 4)} ft³ ÷ 27 = {fmt(cubicYards, 4)} yd³
            </p>
            <p className="font-mono">
              With extra: {fmt(cubicYards, 4)} × {fmt(mult)} = {fmt(yardsWithExtra, 4)} yd³
            </p>
            <p className="font-mono">
              Weight: {fmt(yardsWithExtra, 4)} yd³ × {fmt(dens ?? 1.4)} t/yd³ = {fmt(tons, 4)} tons
            </p>
            <p className="text-zinc-600 dark:text-zinc-400">
              1 cubic yard = 27 cubic feet · tons are US short tons (2,000 lb) · gravel density varies by stone and
              moisture, so check your supplier&apos;s figure
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
