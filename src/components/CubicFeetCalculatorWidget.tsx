"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Shape = "box" | "cylinder" | "known";
type Unit = "ft" | "in" | "yd" | "m" | "cm";

const UNITS: { id: Unit; label: string; toFeet: number }[] = [
  { id: "ft", label: "Feet (ft)", toFeet: 1 },
  { id: "in", label: "Inches (in)", toFeet: 1 / 12 },
  { id: "yd", label: "Yards (yd)", toFeet: 3 },
  { id: "m", label: "Meters (m)", toFeet: 1 / 0.3048 },
  { id: "cm", label: "Centimeters (cm)", toFeet: 1 / 30.48 },
];

const CUBIC_FOOT_M3 = 0.028316846592;
const CUBIC_FOOT_LITERS = 28.316846592;
const CUBIC_FOOT_US_GAL = 1728 / 231;

function fmt(n: number, dp = 4): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return parseFloat(n.toFixed(dp)).toLocaleString("en-US", { maximumFractionDigits: dp });
}

/** Parses a number; "" → null; invalid → NaN. */
function num(v: string): number | null {
  if (v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

export function CubicFeetCalculatorWidget() {
  const [shape, setShape] = useState<Shape>("box");
  const [unit, setUnit] = useState<Unit>("ft");
  const [length, setLength] = useState("10");
  const [width, setWidth] = useState("8");
  const [height, setHeight] = useState("6");
  const [diameter, setDiameter] = useState("4");
  const [cylHeight, setCylHeight] = useState("3");
  const [known, setKnown] = useState("480");
  const [knownUnit, setKnownUnit] = useState<"ft3" | "in3" | "yd3" | "m3" | "l">("ft3");
  const [qty, setQty] = useState("1");

  const u = UNITS.find((x) => x.id === unit)!;
  let error: string | null = null;
  let cubicFeetOne = 0;
  let working = "";

  const check = (vals: (number | null)[], msg: string): string | null => {
    if (vals.some((v) => v === null)) return msg;
    if (vals.some((v) => Number.isNaN(v as number))) return "Enter valid numbers only.";
    if (vals.some((v) => (v as number) <= 0)) return "Every value must be greater than 0.";
    return null;
  };

  if (shape === "box") {
    const vals = [num(length), num(width), num(height)];
    error = check(vals, "Enter the length, width and height.");
    if (!error) {
      const [l, w, h] = vals as number[];
      if (unit === "ft") {
        cubicFeetOne = l * w * h;
        working = `Volume: ${fmt(l)} × ${fmt(w)} × ${fmt(h)} = ${fmt(cubicFeetOne)} cu ft`;
      } else {
        const lf = l * u.toFeet;
        const wf = w * u.toFeet;
        const hf = h * u.toFeet;
        cubicFeetOne = lf * wf * hf;
        working = `Convert to feet: ${fmt(lf)} × ${fmt(wf)} × ${fmt(hf)} = ${fmt(cubicFeetOne)} cu ft`;
      }
    }
  } else if (shape === "cylinder") {
    const vals = [num(diameter), num(cylHeight)];
    error = check(vals, "Enter the diameter and height.");
    if (!error) {
      const [d, h] = vals as number[];
      const rf = (d * u.toFeet) / 2;
      const hf = h * u.toFeet;
      cubicFeetOne = Math.PI * rf * rf * hf;
      working = `Volume: π × (${fmt(rf)} ft)² × ${fmt(hf)} ft = ${fmt(cubicFeetOne)} cu ft`;
    }
  } else {
    const vals = [num(known)];
    error = check(vals, "Enter a volume to convert.");
    if (!error) {
      const k = vals[0] as number;
      const toCuFt = { ft3: 1, in3: 1 / 1728, yd3: 27, m3: 1 / CUBIC_FOOT_M3, l: 1 / CUBIC_FOOT_LITERS }[knownUnit];
      cubicFeetOne = k * toCuFt;
      working = `Convert: ${fmt(k)} × ${fmt(toCuFt, 8)} = ${fmt(cubicFeetOne)} cu ft`;
    }
  }

  const q = num(qty);
  if (!error && (q === null || Number.isNaN(q) || q <= 0)) error = "Quantity must be greater than 0.";
  const count = q ?? 1;
  const cubicFeet = cubicFeetOne * count;

  const rows: [string, string][] = [
    ["Cubic feet (ft³)", fmt(cubicFeet)],
    ["Cubic inches (in³)", fmt(cubicFeet * 1728)],
    ["Cubic yards (yd³)", fmt(cubicFeet / 27)],
    ["Cubic meters (m³)", fmt(cubicFeet * CUBIC_FOOT_M3)],
    ["Liters", fmt(cubicFeet * CUBIC_FOOT_LITERS)],
    ["US gallons", fmt(cubicFeet * CUBIC_FOOT_US_GAL)],
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the dimensions of a box or cylinder, or convert a volume you already know, to get cubic feet and other
        volume units.
      </p>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Shape">
        {(
          [
            ["box", "Box / room"],
            ["cylinder", "Cylinder"],
            ["known", "Convert a volume"],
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

      {shape !== "known" ? (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Measurement unit</span>
          <select className={inputClass} value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
            {UNITS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      {shape === "box" ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Length</span>
            <input className={inputClass} inputMode="decimal" value={length} onChange={(e) => setLength(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Width</span>
            <input className={inputClass} inputMode="decimal" value={width} onChange={(e) => setWidth(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Height / depth</span>
            <input className={inputClass} inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} />
          </label>
        </div>
      ) : shape === "cylinder" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Diameter</span>
            <input className={inputClass} inputMode="decimal" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Height</span>
            <input className={inputClass} inputMode="decimal" value={cylHeight} onChange={(e) => setCylHeight(e.target.value)} />
          </label>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Volume</span>
            <input className={inputClass} inputMode="decimal" value={known} onChange={(e) => setKnown(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Unit</span>
            <select
              className={inputClass}
              value={knownUnit}
              onChange={(e) => setKnownUnit(e.target.value as typeof knownUnit)}
            >
              <option value="ft3">Cubic feet</option>
              <option value="in3">Cubic inches</option>
              <option value="yd3">Cubic yards</option>
              <option value="m3">Cubic meters</option>
              <option value="l">Liters</option>
            </select>
          </label>
        </div>
      )}

      <label className="block max-w-xs text-sm">
        <span className="mb-1 block font-medium">Quantity (identical items)</span>
        <input className={inputClass} inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
      </label>

      {error ? (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      ) : (
        <div className="space-y-3" aria-live="polite">
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Volume</p>
            <p className="font-mono text-2xl font-semibold">{fmt(cubicFeet)} cubic feet</p>
          </div>
          <dl className="grid gap-2 sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                <dt className="text-xs text-zinc-600 dark:text-zinc-400">{k}</dt>
                <dd className="font-mono text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-lg bg-zinc-50 p-3 font-mono text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            <p>{working}</p>
            {count !== 1 ? (
              <p>
                × {fmt(count)} items = {fmt(cubicFeet)} cu ft
              </p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
