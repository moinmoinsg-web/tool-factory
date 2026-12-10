"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Shape = "rectangle" | "circle" | "triangle";
type Unit = "ft" | "ftin" | "in" | "yd" | "m" | "cm";

type Area = {
  id: number;
  shape: Shape;
  /** Each dimension stores [main, inches] — inches only used for the "ftin" unit. */
  d1: [string, string];
  d2: [string, string];
};

const UNITS: [Unit, string][] = [
  ["ft", "Feet"],
  ["ftin", "Feet + inches"],
  ["in", "Inches"],
  ["yd", "Yards"],
  ["m", "Meters"],
  ["cm", "Centimeters"],
];

/** Length of one unit in feet. */
const TO_FEET: Record<Exclude<Unit, "ftin">, number> = {
  ft: 1,
  in: 1 / 12,
  yd: 3,
  m: 1 / 0.3048,
  cm: 1 / 30.48,
};

const SQFT_TO_SQM = 0.09290304;

function fmt(n: number, dp = 4): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return parseFloat(n.toFixed(dp)).toLocaleString("en-US", { maximumFractionDigits: dp });
}

function labels(shape: Shape): [string, string | null] {
  if (shape === "rectangle") return ["Length", "Width"];
  if (shape === "circle") return ["Diameter", null];
  return ["Base", "Height"];
}

function toFeet(dim: [string, string], unit: Unit): number | null {
  const [main, inch] = dim;
  if (unit === "ftin") {
    if (main.trim() === "" && inch.trim() === "") return null;
    const f = main.trim() === "" ? 0 : Number(main);
    const i = inch.trim() === "" ? 0 : Number(inch);
    if (!Number.isFinite(f) || !Number.isFinite(i)) return NaN;
    return f + i / 12;
  }
  if (main.trim() === "") return null;
  const v = Number(main);
  if (!Number.isFinite(v)) return NaN;
  return v * TO_FEET[unit];
}

let nextId = 3;

export function SquareFootageCalculatorWidget() {
  const [unit, setUnit] = useState<Unit>("ft");
  const [areas, setAreas] = useState<Area[]>([
    { id: 1, shape: "rectangle", d1: ["12", ""], d2: ["15", ""] },
  ]);
  const [waste, setWaste] = useState("0");
  const [price, setPrice] = useState("");

  const update = (id: number, patch: Partial<Area>) =>
    setAreas((list) => list.map((a) => (a.id === id ? { ...a, ...patch } : a)));

  const rows = areas.map((a, idx) => {
    const [l1, l2] = labels(a.shape);
    const x = toFeet(a.d1, unit);
    const y = l2 ? toFeet(a.d2, unit) : 1;
    if (x === null || y === null) return { id: a.id, error: `Area ${idx + 1}: enter ${l2 ? `${l1.toLowerCase()} and ${l2.toLowerCase()}` : l1.toLowerCase()}.` };
    if (Number.isNaN(x) || Number.isNaN(y)) return { id: a.id, error: `Area ${idx + 1}: enter valid numbers only.` };
    if (x <= 0 || y <= 0) return { id: a.id, error: `Area ${idx + 1}: dimensions must be greater than 0.` };
    let sqft: number;
    let working: string;
    if (a.shape === "rectangle") {
      sqft = x * y;
      working = `${fmt(x)} ft × ${fmt(y)} ft = ${fmt(sqft)} sq ft`;
    } else if (a.shape === "circle") {
      sqft = Math.PI * (x / 2) ** 2;
      working = `π × (${fmt(x)} ÷ 2)² = π × ${fmt((x / 2) ** 2)} = ${fmt(sqft)} sq ft`;
    } else {
      sqft = (x * y) / 2;
      working = `${fmt(x)} ft × ${fmt(y)} ft ÷ 2 = ${fmt(sqft)} sq ft`;
    }
    return { id: a.id, sqft, working: `Area ${idx + 1} (${a.shape}): ${working}` };
  });

  const errors = rows.filter((r): r is { id: number; error: string } => "error" in r);
  const good = rows.filter((r): r is { id: number; sqft: number; working: string } => "sqft" in r);
  const total = good.reduce((s, r) => s + r.sqft, 0);

  const wasteNum = waste.trim() === "" ? 0 : Number(waste);
  const wasteOk = Number.isFinite(wasteNum) && wasteNum >= 0;
  const withWaste = wasteOk ? total * (1 + wasteNum / 100) : total;
  const priceNum = price.trim() === "" ? null : Number(price);
  const priceOk = priceNum === null || (Number.isFinite(priceNum) && priceNum >= 0);

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Pick a unit, enter the dimensions of each area, and add more areas for L-shaped or multi-room spaces.
      </p>
      <label className="block max-w-xs text-sm">
        <span className="mb-1 block font-medium">Measurement unit</span>
        <select className={inputClass} value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
          {UNITS.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div className="space-y-3">
        {areas.map((a, idx) => {
          const [l1, l2] = labels(a.shape);
          const dims: [string, [string, string], (v: [string, string]) => void][] = [
            [l1, a.d1, (v) => update(a.id, { d1: v })],
          ];
          if (l2) dims.push([l2, a.d2, (v) => update(a.id, { d2: v })]);
          return (
            <div key={a.id} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">Area {idx + 1}</span>
                <select
                  aria-label={`Shape of area ${idx + 1}`}
                  className="rounded-lg border border-zinc-300 bg-white p-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                  value={a.shape}
                  onChange={(e) => update(a.id, { shape: e.target.value as Shape })}
                >
                  <option value="rectangle">Rectangle / square</option>
                  <option value="circle">Circle</option>
                  <option value="triangle">Triangle</option>
                </select>
                {areas.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => setAreas((list) => list.filter((x) => x.id !== a.id))}
                    className="ml-auto rounded-lg border border-zinc-300 px-2 py-1 text-xs dark:border-zinc-700"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {dims.map(([label, val, set]) => (
                  <div key={label} className="text-sm">
                    <span className="mb-1 block font-medium">
                      {label} ({unit === "ftin" ? "ft + in" : unit})
                    </span>
                    {unit === "ftin" ? (
                      <div className="flex gap-2">
                        <input aria-label={`${label} feet`} className={inputClass} inputMode="decimal" placeholder="ft" value={val[0]} onChange={(e) => set([e.target.value, val[1]])} />
                        <input aria-label={`${label} inches`} className={inputClass} inputMode="decimal" placeholder="in" value={val[1]} onChange={(e) => set([val[0], e.target.value])} />
                      </div>
                    ) : (
                      <input aria-label={label} className={inputClass} inputMode="decimal" value={val[0]} onChange={(e) => set([e.target.value, val[1]])} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <button
          type="button"
          onClick={() => setAreas((list) => [...list, { id: nextId++, shape: "rectangle", d1: ["", ""], d2: ["", ""] }])}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700"
        >
          + Add another area
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Waste / overage (%)</span>
          <input className={inputClass} inputMode="decimal" value={waste} onChange={(e) => setWaste(e.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Price per sq ft (optional)</span>
          <input className={inputClass} inputMode="decimal" placeholder="e.g. 4.50" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
      </div>

      {errors.length > 0 ? (
        <div role="alert" className="space-y-1 text-sm text-red-600 dark:text-red-400">
          {errors.map((e) => (
            <p key={e.id}>{e.error}</p>
          ))}
        </div>
      ) : !wasteOk || !priceOk ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          Waste and price must be 0 or more.
        </p>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Total area</div>
              <div className="font-mono text-2xl font-semibold">{fmt(total, 2)} sq ft</div>
              {wasteNum > 0 ? (
                <div className="text-xs text-zinc-500">
                  {fmt(withWaste, 2)} sq ft with {fmt(wasteNum)}% waste
                </div>
              ) : null}
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Other units</div>
              <div className="font-mono text-sm font-semibold">{fmt(total * SQFT_TO_SQM)} m²</div>
              <div className="font-mono text-sm font-semibold">{fmt(total / 9)} sq yd</div>
              <div className="font-mono text-sm font-semibold">{fmt(total * 144, 2)} sq in</div>
              <div className="font-mono text-sm font-semibold">{fmt(total / 43560, 6)} acres</div>
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Estimated cost</div>
              {priceNum !== null ? (
                <>
                  <div className="font-mono text-2xl font-semibold">
                    ${(withWaste * priceNum).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {fmt(withWaste, 2)} sq ft × ${fmt(priceNum)}
                  </div>
                </>
              ) : (
                <div className="text-sm text-zinc-500">Enter a price per sq ft to estimate cost.</div>
              )}
            </div>
          </div>
          <div className="space-y-1 text-sm">
            {good.map((r) => (
              <p key={r.id} className="font-mono">{r.working}</p>
            ))}
            {good.length > 1 ? <p className="font-mono">Total = {good.map((r) => fmt(r.sqft)).join(" + ")} = {fmt(total)} sq ft</p> : null}
            <p className="text-zinc-600 dark:text-zinc-400">1 sq ft = 0.09290304 m² · 1 sq yd = 9 sq ft · 1 acre = 43,560 sq ft</p>
          </div>
        </div>
      )}
    </div>
  );
}
