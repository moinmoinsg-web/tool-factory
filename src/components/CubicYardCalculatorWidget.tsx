"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Mode = "rectangle" | "circle" | "triangle" | "convert";
type LenUnit = "ft" | "in" | "yd" | "m" | "cm";
type VolUnit = "yd3" | "ft3" | "in3" | "m3" | "l" | "gal";

const LEN_UNITS: { id: LenUnit; label: string; toFeet: number }[] = [
  { id: "ft", label: "Feet (ft)", toFeet: 1 },
  { id: "in", label: "Inches (in)", toFeet: 1 / 12 },
  { id: "yd", label: "Yards (yd)", toFeet: 3 },
  { id: "m", label: "Meters (m)", toFeet: 1 / 0.3048 },
  { id: "cm", label: "Centimeters (cm)", toFeet: 1 / 30.48 },
];

const CUBIC_YARD_M3 = 0.764554857984;
const CUBIC_YARD_LITERS = 764.554857984;
const CUBIC_YARD_US_GAL = (27 * 1728) / 231;

const MATERIAL_PRESETS: { label: string; value: string }[] = [
  { label: "Mulch 0.5", value: "0.5" },
  { label: "Topsoil 1.1", value: "1.1" },
  { label: "Gravel 1.4", value: "1.4" },
  { label: "Sand 1.35", value: "1.35" },
  { label: "Concrete 2.0", value: "2.0" },
];

function fmt(n: number, dp = 4): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return parseFloat(n.toFixed(dp)).toLocaleString("en-US", { maximumFractionDigits: dp });
}

function money(n: number): string {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Parses a number; "" → null; invalid → NaN. */
function num(v: string): number | null {
  if (v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

function UnitSelect({ value, onChange, label }: { value: LenUnit; onChange: (u: LenUnit) => void; label: string }) {
  return (
    <select aria-label={label} className={inputClass} value={value} onChange={(e) => onChange(e.target.value as LenUnit)}>
      {LEN_UNITS.map((x) => (
        <option key={x.id} value={x.id}>
          {x.label}
        </option>
      ))}
    </select>
  );
}

export function CubicYardCalculatorWidget() {
  const [mode, setMode] = useState<Mode>("rectangle");
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("10");
  const [depth, setDepth] = useState("4");
  const [lenUnit, setLenUnit] = useState<LenUnit>("ft");
  const [depthUnit, setDepthUnit] = useState<LenUnit>("in");
  const [diameter, setDiameter] = useState("12");
  const [roundDepth, setRoundDepth] = useState("3");
  const [base, setBase] = useState("10");
  const [triHeight, setTriHeight] = useState("6");
  const [triDepth, setTriDepth] = useState("6");
  const [known, setKnown] = useState("270");
  const [knownUnit, setKnownUnit] = useState<VolUnit>("ft3");
  const [extra, setExtra] = useState("0");
  const [density, setDensity] = useState("");
  const [price, setPrice] = useState("");
  const [bagSize, setBagSize] = useState("");

  const toFeet = (u: LenUnit) => LEN_UNITS.find((x) => x.id === u)!.toFeet;

  let error: string | null = null;
  let cubicFeet = 0;
  let working: string[] = [];

  const check = (vals: (number | null)[], msg: string, allowZero = false): string | null => {
    if (vals.some((v) => v === null)) return msg;
    if (vals.some((v) => Number.isNaN(v as number))) return "Enter valid numbers only.";
    if (vals.some((v) => (allowZero ? (v as number) < 0 : (v as number) <= 0)))
      return allowZero ? "Values cannot be negative." : "Every measurement must be greater than 0.";
    return null;
  };

  if (mode === "rectangle") {
    const vals = [num(length), num(width), num(depth)];
    error = check(vals, "Enter the length, width and depth.");
    if (!error) {
      const [l, w, d] = vals as number[];
      const lf = l * toFeet(lenUnit);
      const wf = w * toFeet(lenUnit);
      const df = d * toFeet(depthUnit);
      cubicFeet = lf * wf * df;
      working = [
        `Length × width: ${fmt(lf)} ft × ${fmt(wf)} ft = ${fmt(lf * wf)} sq ft`,
        `Depth in feet: ${fmt(df, 6)} ft`,
        `Volume: ${fmt(lf * wf)} × ${fmt(df, 6)} = ${fmt(cubicFeet)} cu ft`,
        `Cubic yards: ${fmt(cubicFeet)} ÷ 27 = ${fmt(cubicFeet / 27)} cu yd`,
      ];
    }
  } else if (mode === "circle") {
    const vals = [num(diameter), num(roundDepth)];
    error = check(vals, "Enter the diameter and depth.");
    if (!error) {
      const [dia, d] = vals as number[];
      const r = (dia * toFeet(lenUnit)) / 2;
      const df = d * toFeet(depthUnit);
      const area = Math.PI * r * r;
      cubicFeet = area * df;
      working = [
        `Radius: ${fmt(dia * toFeet(lenUnit))} ft ÷ 2 = ${fmt(r)} ft`,
        `Area: π × ${fmt(r)}² = ${fmt(area)} sq ft`,
        `Volume: ${fmt(area)} × ${fmt(df, 6)} ft = ${fmt(cubicFeet)} cu ft`,
        `Cubic yards: ${fmt(cubicFeet)} ÷ 27 = ${fmt(cubicFeet / 27)} cu yd`,
      ];
    }
  } else if (mode === "triangle") {
    const vals = [num(base), num(triHeight), num(triDepth)];
    error = check(vals, "Enter the base, height and depth.");
    if (!error) {
      const [b, h, d] = vals as number[];
      const bf = b * toFeet(lenUnit);
      const hf = h * toFeet(lenUnit);
      const df = d * toFeet(depthUnit);
      const area = 0.5 * bf * hf;
      cubicFeet = area * df;
      working = [
        `Area: ½ × ${fmt(bf)} ft × ${fmt(hf)} ft = ${fmt(area)} sq ft`,
        `Volume: ${fmt(area)} × ${fmt(df, 6)} ft = ${fmt(cubicFeet)} cu ft`,
        `Cubic yards: ${fmt(cubicFeet)} ÷ 27 = ${fmt(cubicFeet / 27)} cu yd`,
      ];
    }
  } else {
    const vals = [num(known)];
    error = check(vals, "Enter a volume to convert.");
    if (!error) {
      const k = vals[0] as number;
      const toCuFt: Record<VolUnit, number> = {
        yd3: 27,
        ft3: 1,
        in3: 1 / 1728,
        m3: 27 / CUBIC_YARD_M3,
        l: 27 / CUBIC_YARD_LITERS,
        gal: 27 / CUBIC_YARD_US_GAL,
      };
      cubicFeet = k * toCuFt[knownUnit];
      working = [
        `Convert to cubic feet: ${fmt(k)} × ${fmt(toCuFt[knownUnit], 8)} = ${fmt(cubicFeet)} cu ft`,
        `Cubic yards: ${fmt(cubicFeet)} ÷ 27 = ${fmt(cubicFeet / 27)} cu yd`,
      ];
    }
  }

  const extraNum = num(extra) ?? 0;
  if (!error) {
    const e = check([extraNum], "", true);
    if (e) error = "Extra allowance must be 0 or more.";
  }
  const dens = num(density);
  const priceNum = num(price);
  const bag = num(bagSize);
  if (!error && dens !== null && (Number.isNaN(dens) || dens <= 0)) error = "Density must be greater than 0.";
  if (!error && priceNum !== null && (Number.isNaN(priceNum) || priceNum < 0)) error = "Price cannot be negative.";
  if (!error && bag !== null && (Number.isNaN(bag) || bag <= 0)) error = "Bag size must be greater than 0.";

  const cubicYards = cubicFeet / 27;
  const mult = 1 + extraNum / 100;
  const yardsOrder = cubicYards * mult;
  const feetOrder = cubicFeet * mult;

  const rows: [string, string][] = [
    ["Cubic yards (yd³)", fmt(yardsOrder)],
    ["Cubic feet (ft³)", fmt(feetOrder)],
    ["Cubic meters (m³)", fmt(yardsOrder * CUBIC_YARD_M3)],
    ["Liters", fmt(yardsOrder * CUBIC_YARD_LITERS)],
    ["US gallons", fmt(yardsOrder * CUBIC_YARD_US_GAL)],
  ];
  if (dens !== null && !Number.isNaN(dens)) {
    rows.push(["Weight (US tons)", fmt(yardsOrder * dens, 3)]);
    rows.push(["Weight (pounds)", fmt(Math.round(yardsOrder * dens * 2000))]);
  }
  if (priceNum !== null && !Number.isNaN(priceNum)) rows.push(["Estimated cost", `$${money(yardsOrder * priceNum)}`]);
  if (bag !== null && !Number.isNaN(bag)) rows.push([`Bags of ${fmt(bag)} cu ft`, fmt(Math.ceil(feetOrder / bag - 1e-9))]);

  const modeBtn = (id: Mode, label: string) => (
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
  );

  const depthFields = (value: string, setter: (s: string) => void) => (
    <div className="grid grid-cols-2 gap-2">
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Depth</span>
        <input className={inputClass} inputMode="decimal" value={value} onChange={(e) => setter(e.target.value)} />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Depth unit</span>
        <UnitSelect value={depthUnit} onChange={setDepthUnit} label="Depth unit" />
      </label>
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the size and depth of an area, or convert a volume you already know, to get cubic yards of concrete,
        mulch, soil, gravel or fill. Length and width share one unit; depth can use a different unit, such as inches.
      </p>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Shape">
        {modeBtn("rectangle", "Rectangle / slab")}
        {modeBtn("circle", "Circle")}
        {modeBtn("triangle", "Triangle")}
        {modeBtn("convert", "Convert a volume")}
      </div>

      {mode !== "convert" ? (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Length / width unit</span>
          <UnitSelect value={lenUnit} onChange={setLenUnit} label="Length and width unit" />
        </label>
      ) : null}

      {mode === "rectangle" ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Length</span>
            <input className={inputClass} inputMode="decimal" value={length} onChange={(e) => setLength(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Width</span>
            <input className={inputClass} inputMode="decimal" value={width} onChange={(e) => setWidth(e.target.value)} />
          </label>
          {depthFields(depth, setDepth)}
        </div>
      ) : mode === "circle" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Diameter</span>
            <input className={inputClass} inputMode="decimal" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
          </label>
          {depthFields(roundDepth, setRoundDepth)}
        </div>
      ) : mode === "triangle" ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Base</span>
            <input className={inputClass} inputMode="decimal" value={base} onChange={(e) => setBase(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Height (of triangle)</span>
            <input className={inputClass} inputMode="decimal" value={triHeight} onChange={(e) => setTriHeight(e.target.value)} />
          </label>
          {depthFields(triDepth, setTriDepth)}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Volume</span>
            <input className={inputClass} inputMode="decimal" value={known} onChange={(e) => setKnown(e.target.value)} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Unit</span>
            <select className={inputClass} value={knownUnit} onChange={(e) => setKnownUnit(e.target.value as VolUnit)}>
              <option value="yd3">Cubic yards</option>
              <option value="ft3">Cubic feet</option>
              <option value="in3">Cubic inches</option>
              <option value="m3">Cubic meters</option>
              <option value="l">Liters</option>
              <option value="gal">US gallons</option>
            </select>
          </label>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Extra for waste (%)</span>
          <input className={inputClass} inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} />
        </label>
        <div className="space-y-1">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Density, tons/yd³ (optional)</span>
            <input className={inputClass} inputMode="decimal" placeholder="e.g. 1.4" value={density} onChange={(e) => setDensity(e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-1" aria-label="Density presets">
            {MATERIAL_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setDensity(p.value)}
                className={`rounded-md border px-1.5 py-0.5 font-mono text-xs ${
                  density === p.value ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-300 dark:border-zinc-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Price per cubic yard (optional)</span>
          <input className={inputClass} inputMode="decimal" placeholder="e.g. 140" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Bag size, cu ft (optional)</span>
          <input className={inputClass} inputMode="decimal" placeholder="e.g. 2" value={bagSize} onChange={(e) => setBagSize(e.target.value)} />
        </label>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      ) : (
        <div className="space-y-3" aria-live="polite">
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {extraNum > 0 ? `Cubic yards including ${fmt(extraNum)}% extra` : "Cubic yards"}
            </p>
            <p className="font-mono text-2xl font-semibold">{fmt(yardsOrder)} cubic yards</p>
            {extraNum > 0 ? (
              <p className="text-xs text-zinc-500">
                {fmt(cubicYards)} cu yd before extra · order about {fmt(Math.ceil(yardsOrder * 4 - 1e-9) / 4, 2)} cu yd (rounded up to ¼ yard)
              </p>
            ) : (
              <p className="text-xs text-zinc-500">Order about {fmt(Math.ceil(yardsOrder * 4 - 1e-9) / 4, 2)} cu yd (rounded up to ¼ yard)</p>
            )}
          </div>
          <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                <dt className="text-xs text-zinc-600 dark:text-zinc-400">{k}</dt>
                <dd className="font-mono text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-lg bg-zinc-50 p-3 font-mono text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {working.map((w) => (
              <p key={w}>{w}</p>
            ))}
            {extraNum > 0 ? (
              <p>
                With {fmt(extraNum)}% extra: {fmt(cubicYards)} × {fmt(mult)} = {fmt(yardsOrder)} cu yd
              </p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
