"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Mode = "rectangle" | "circle" | "tons";
type LenUnit = "ft" | "in" | "yd" | "m";
type ThickUnit = "in" | "cm" | "ft";

const LEN_UNITS: { id: LenUnit; label: string; toFeet: number }[] = [
  { id: "ft", label: "Feet (ft)", toFeet: 1 },
  { id: "in", label: "Inches (in)", toFeet: 1 / 12 },
  { id: "yd", label: "Yards (yd)", toFeet: 3 },
  { id: "m", label: "Meters (m)", toFeet: 1 / 0.3048 },
];

const THICK_UNITS: { id: ThickUnit; label: string; toInches: number }[] = [
  { id: "in", label: "Inches (in)", toInches: 1 },
  { id: "cm", label: "Centimeters (cm)", toInches: 1 / 2.54 },
  { id: "ft", label: "Feet (ft)", toInches: 12 },
];

const DENSITY_PRESETS: { label: string; value: string }[] = [
  { label: "Hot mix 145", value: "145" },
  { label: "Dense mix 148", value: "148" },
  { label: "Porous 130", value: "130" },
  { label: "Cold patch 140", value: "140" },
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

export function AsphaltCalculatorWidget() {
  const [mode, setMode] = useState<Mode>("rectangle");
  const [length, setLength] = useState("50");
  const [width, setWidth] = useState("12");
  const [diameter, setDiameter] = useState("20");
  const [thickness, setThickness] = useState("3");
  const [lenUnit, setLenUnit] = useState<LenUnit>("ft");
  const [thickUnit, setThickUnit] = useState<ThickUnit>("in");
  const [knownTons, setKnownTons] = useState("10");
  const [density, setDensity] = useState("145");
  const [extra, setExtra] = useState("5");
  const [price, setPrice] = useState("");

  const toFeet = (u: LenUnit) => LEN_UNITS.find((x) => x.id === u)!.toFeet;
  const toInches = (u: ThickUnit) => THICK_UNITS.find((x) => x.id === u)!.toInches;

  const check = (vals: (number | null)[], msg: string): string | null => {
    if (vals.some((v) => v === null)) return msg;
    if (vals.some((v) => Number.isNaN(v as number))) return "Enter valid numbers only.";
    if (vals.some((v) => (v as number) <= 0)) return "Every measurement must be greater than 0.";
    return null;
  };

  let error: string | null = null;
  let areaSqFt = 0;
  let thicknessIn = 0;
  let cubicFeet = 0;
  let working: string[] = [];
  let coverageMode = false;

  const dens = num(density);
  if (dens === null) error = "Enter the asphalt density in pounds per cubic foot (145 is typical).";
  else if (Number.isNaN(dens) || dens <= 0) error = "Density must be greater than 0 pounds per cubic foot.";
  const densNum = dens ?? 145;

  if (!error && mode === "rectangle") {
    const vals = [num(length), num(width), num(thickness)];
    error = check(vals, "Enter the length, width and thickness.");
    if (!error) {
      const [l, w, t] = vals as number[];
      const lf = l * toFeet(lenUnit);
      const wf = w * toFeet(lenUnit);
      thicknessIn = t * toInches(thickUnit);
      areaSqFt = lf * wf;
      cubicFeet = areaSqFt * (thicknessIn / 12);
      working = [
        `Area: ${fmt(lf)} ft × ${fmt(wf)} ft = ${fmt(areaSqFt)} sq ft (${fmt(areaSqFt / 9)} sq yd)`,
        `Thickness: ${fmt(thicknessIn)} in ÷ 12 = ${fmt(thicknessIn / 12, 6)} ft`,
        `Volume: ${fmt(areaSqFt)} × ${fmt(thicknessIn / 12, 6)} = ${fmt(cubicFeet)} cu ft (${fmt(cubicFeet / 27)} cu yd)`,
        `Weight: ${fmt(cubicFeet)} cu ft × ${fmt(densNum)} lb/cu ft = ${fmt(Math.round(cubicFeet * densNum))} lb`,
        `Tons: ${fmt(Math.round(cubicFeet * densNum))} ÷ 2,000 = ${fmt((cubicFeet * densNum) / 2000)} tons`,
      ];
    }
  } else if (!error && mode === "circle") {
    const vals = [num(diameter), num(thickness)];
    error = check(vals, "Enter the diameter and thickness.");
    if (!error) {
      const [dia, t] = vals as number[];
      const r = (dia * toFeet(lenUnit)) / 2;
      thicknessIn = t * toInches(thickUnit);
      areaSqFt = Math.PI * r * r;
      cubicFeet = areaSqFt * (thicknessIn / 12);
      working = [
        `Radius: ${fmt(dia * toFeet(lenUnit))} ft ÷ 2 = ${fmt(r)} ft`,
        `Area: π × ${fmt(r)}² = ${fmt(areaSqFt)} sq ft`,
        `Thickness: ${fmt(thicknessIn)} in ÷ 12 = ${fmt(thicknessIn / 12, 6)} ft`,
        `Volume: ${fmt(areaSqFt)} × ${fmt(thicknessIn / 12, 6)} = ${fmt(cubicFeet)} cu ft (${fmt(cubicFeet / 27)} cu yd)`,
        `Weight: ${fmt(cubicFeet)} × ${fmt(densNum)} = ${fmt(Math.round(cubicFeet * densNum))} lb ÷ 2,000 = ${fmt((cubicFeet * densNum) / 2000)} tons`,
      ];
    }
  } else if (!error) {
    coverageMode = true;
    const vals = [num(knownTons), num(thickness)];
    error = check(vals, "Enter the tons of asphalt and the thickness.");
    if (!error) {
      const [tons, t] = vals as number[];
      thicknessIn = t * toInches(thickUnit);
      cubicFeet = (tons * 2000) / densNum;
      areaSqFt = cubicFeet / (thicknessIn / 12);
      working = [
        `Weight: ${fmt(tons)} tons × 2,000 = ${fmt(tons * 2000)} lb`,
        `Volume: ${fmt(tons * 2000)} lb ÷ ${fmt(densNum)} lb/cu ft = ${fmt(cubicFeet)} cu ft (${fmt(cubicFeet / 27)} cu yd)`,
        `Area at ${fmt(thicknessIn)} in: ${fmt(cubicFeet)} ÷ ${fmt(thicknessIn / 12, 6)} ft = ${fmt(areaSqFt)} sq ft (${fmt(areaSqFt / 9)} sq yd)`,
      ];
    }
  }

  const extraNum = num(extra) ?? 0;
  if (!error && (Number.isNaN(extraNum) || extraNum < 0)) error = "Extra allowance must be 0 or more.";
  const priceNum = num(price);
  if (!error && priceNum !== null && (Number.isNaN(priceNum) || priceNum < 0)) error = "Price cannot be negative.";

  const mult = coverageMode ? 1 : 1 + extraNum / 100;
  const feetFinal = cubicFeet * mult;
  const tonsFinal = (feetFinal * densNum) / 2000;
  const poundsFinal = feetFinal * densNum;
  const sqFtPerTon = thicknessIn > 0 ? 2000 / (densNum * (thicknessIn / 12)) : 0;

  const rows: [string, string][] = coverageMode
    ? [
        ["Area covered (sq ft)", fmt(areaSqFt, 2)],
        ["Area covered (sq yd)", fmt(areaSqFt / 9, 2)],
        ["Volume (cu ft)", fmt(cubicFeet)],
        ["Volume (cu yd)", fmt(cubicFeet / 27)],
        ["Sq ft covered per ton", fmt(sqFtPerTon, 2)],
      ]
    : [
        ["Area (sq ft)", fmt(areaSqFt, 2)],
        ["Area (sq yd)", fmt(areaSqFt / 9, 2)],
        ["Asphalt (US tons)", fmt(tonsFinal, 3)],
        ["Asphalt (pounds)", fmt(Math.round(poundsFinal))],
        ["Volume (cu ft)", fmt(feetFinal)],
        ["Volume (cu yd)", fmt(feetFinal / 27)],
        ["Sq ft covered per ton", fmt(sqFtPerTon, 2)],
      ];
  if (!coverageMode && priceNum !== null && !Number.isNaN(priceNum)) {
    rows.push(["Estimated cost", `$${money(tonsFinal * priceNum)}`]);
  }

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

  const thicknessField = (
    <div className="grid grid-cols-2 gap-2">
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Thickness</span>
        <input className={inputClass} inputMode="decimal" value={thickness} onChange={(e) => setThickness(e.target.value)} />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Thickness unit</span>
        <select className={inputClass} value={thickUnit} onChange={(e) => setThickUnit(e.target.value as ThickUnit)}>
          {THICK_UNITS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the size of a driveway, parking area or path and the compacted asphalt thickness to get the tons of
        asphalt needed, or enter tons to see how much area they cover. Thickness can be in inches, centimeters or feet.
      </p>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Calculation">
        {modeBtn("rectangle", "Rectangle / driveway")}
        {modeBtn("circle", "Circle")}
        {modeBtn("tons", "Tons → area covered")}
      </div>

      {mode !== "tons" ? (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Length / width unit</span>
          <select className={inputClass} value={lenUnit} onChange={(e) => setLenUnit(e.target.value as LenUnit)}>
            {LEN_UNITS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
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
          {thicknessField}
        </div>
      ) : mode === "circle" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Diameter</span>
            <input className={inputClass} inputMode="decimal" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
          </label>
          {thicknessField}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Asphalt (US tons)</span>
            <input className={inputClass} inputMode="decimal" value={knownTons} onChange={(e) => setKnownTons(e.target.value)} />
          </label>
          {thicknessField}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Density (lb per cu ft)</span>
            <input className={inputClass} inputMode="decimal" value={density} onChange={(e) => setDensity(e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-1" aria-label="Density presets">
            {DENSITY_PRESETS.map((p) => (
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
        {mode !== "tons" ? (
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Extra for waste (%)</span>
            <input className={inputClass} inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} />
          </label>
        ) : null}
        {mode !== "tons" ? (
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Price per ton (optional)</span>
            <input className={inputClass} inputMode="decimal" placeholder="e.g. 120" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      ) : (
        <div className="space-y-3" aria-live="polite">
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            {coverageMode ? (
              <>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Area covered at {fmt(thicknessIn)} in thick</p>
                <p className="font-mono text-2xl font-semibold">{fmt(areaSqFt, 2)} sq ft</p>
                <p className="text-xs text-zinc-500">{fmt(areaSqFt / 9, 2)} sq yd</p>
              </>
            ) : (
              <>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {extraNum > 0 ? `Asphalt needed including ${fmt(extraNum)}% extra` : "Asphalt needed"}
                </p>
                <p className="font-mono text-2xl font-semibold">{fmt(tonsFinal, 3)} US tons</p>
                <p className="text-xs text-zinc-500">
                  {extraNum > 0 ? `${fmt((cubicFeet * densNum) / 2000, 3)} tons before extra · ` : ""}
                  order about {fmt(Math.ceil(tonsFinal * 2 - 1e-9) / 2, 1)} tons (rounded up to ½ ton)
                </p>
              </>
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
            {!coverageMode && extraNum > 0 ? (
              <p>
                With {fmt(extraNum)}% extra: {fmt((cubicFeet * densNum) / 2000)} × {fmt(mult)} = {fmt(tonsFinal)} tons
              </p>
            ) : null}
          </div>
          <p className="text-xs text-zinc-500">
            Tons are US short tons (2,000 lb). Compacted hot-mix asphalt is often taken as about 145 lb per cubic foot
            (≈ 3,915 lb, or 1.96 tons, per cubic yard); ask your supplier for the density of their mix.
          </p>
        </div>
      )}
    </div>
  );
}
