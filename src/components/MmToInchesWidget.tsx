"use client";

import { useMemo, useState } from "react";

/** International inch definition: 1 in = 25.4 mm exactly. */
export const MM_PER_INCH = 25.4;

export function mmToInches(mm: number) {
  return mm / MM_PER_INCH;
}

export function inchesToMm(inches: number) {
  return inches * MM_PER_INCH;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Nearest 1/64 inch, reduced, as a mixed number. */
export function nearestSixtyFourth(inches: number) {
  if (!Number.isFinite(inches)) return "—";
  const sign = inches < 0 ? "-" : "";
  const sixtyFourths = Math.round(Math.abs(inches) * 64);
  const whole = Math.floor(sixtyFourths / 64);
  let numerator = sixtyFourths % 64;
  if (numerator === 0) return `${sign}${whole}`;
  let denominator = 64;
  const divisor = gcd(numerator, denominator);
  numerator /= divisor;
  denominator /= divisor;
  if (whole === 0) return `${sign}${numerator}/${denominator}`;
  return `${sign}${whole} ${numerator}/${denominator}`;
}

export function feetAndInches(inches: number) {
  if (!Number.isFinite(inches)) return "—";
  const sign = inches < 0 ? "-" : "";
  const abs = Math.abs(inches);
  const feet = Math.floor(abs / 12);
  const remainder = abs - feet * 12;
  return `${sign}${feet} ft ${fmt(remainder, 4)} in`;
}

function num(value: string) {
  if (value.trim() === "") return NaN;
  return Number(value.replace(/,/g, ""));
}

function fmt(value: number, digits = 4) {
  if (!Number.isFinite(value)) return "—";
  const rounded = Number(value.toFixed(digits));
  return rounded.toLocaleString(undefined, { maximumFractionDigits: digits });
}

const inputClass =
  "w-32 rounded-lg border border-zinc-300 bg-zinc-50 p-2 text-base tabular-nums text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
const cardClass =
  "rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-5";
const titleClass = "text-base font-semibold text-zinc-900 dark:text-zinc-50";
const labelClass = "flex flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300";

function Field({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
}) {
  return (
    <label className={labelClass}>
      <span>
        {label}
        {suffix ? ` (${suffix})` : ""}
      </span>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </label>
  );
}

function Stat({ label, value, formula }: { label: string; value: string; formula?: string }) {
  return (
    <div className="rounded-lg bg-zinc-100 px-3 py-2 dark:bg-zinc-900" aria-live="polite">
      <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
      <div className="text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{value}</div>
      {formula ? (
        <div className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">{formula}</div>
      ) : null}
    </div>
  );
}

const QUICK_MM = [1, 5, 8, 10, 12.7, 15, 20, 25, 25.4, 50, 100, 254, 500, 1000];
const QUICK_IN = [
  { label: "1/16 in", inches: 1 / 16 },
  { label: "1/8 in", inches: 1 / 8 },
  { label: "1/4 in", inches: 1 / 4 },
  { label: "3/8 in", inches: 3 / 8 },
  { label: "1/2 in", inches: 1 / 2 },
  { label: "3/4 in", inches: 3 / 4 },
  { label: "1 in", inches: 1 },
  { label: "2 in", inches: 2 },
  { label: "6 in", inches: 6 },
  { label: "12 in (1 ft)", inches: 12 },
];

export function MmToInchesWidget() {
  const [mm, setMm] = useState("10");
  const [inches, setInches] = useState("1");
  const [feet, setFeet] = useState("5");
  const [extraIn, setExtraIn] = useState("6");

  const mmVal = num(mm);
  const inFromMm = mmToInches(mmVal);

  const inVal = num(inches);
  const mmFromIn = inchesToMm(inVal);

  const ftVal = num(feet);
  const extraVal = num(extraIn);
  const totalInches = ftVal * 12 + extraVal;
  const mmFromFtIn = inchesToMm(totalInches);

  const mmRows = useMemo(
    () =>
      QUICK_MM.map((value) => ({
        mm: value,
        inches: mmToInches(value),
        fraction: nearestSixtyFourth(mmToInches(value)),
      })),
    [],
  );
  const inRows = useMemo(
    () => QUICK_IN.map((row) => ({ ...row, mm: inchesToMm(row.inches) })),
    [],
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={cardClass}>
        <h2 className={titleClass}>Millimeters to inches</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Divide millimeters by 25.4 to get inches. The inch has been defined as exactly 25.4 mm since 1959.
        </p>
        <div className="mt-4">
          <Field label="Millimeters" value={mm} onChange={setMm} suffix="mm" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Inches" value={`${fmt(inFromMm, 6)} in`} formula="in = mm ÷ 25.4" />
          <Stat label="Feet and inches" value={feetAndInches(inFromMm)} formula="ft = whole inches ÷ 12" />
          <Stat label="Nearest 1/64 inch" value={`${nearestSixtyFourth(inFromMm)} in`} formula="round(in × 64) / 64" />
          <Stat label="Centimeters" value={`${fmt(mmVal / 10, 4)} cm`} formula="cm = mm ÷ 10" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Inches to millimeters</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Multiply inches by 25.4 to get millimeters. Decimal inches such as 0.25 and 1.5 both work.
        </p>
        <div className="mt-4">
          <Field label="Inches" value={inches} onChange={setInches} suffix="in" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Millimeters" value={`${fmt(mmFromIn, 4)} mm`} formula="mm = in × 25.4" />
          <Stat label="Centimeters" value={`${fmt(mmFromIn / 10, 4)} cm`} formula="cm = mm ÷ 10" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Feet and inches to millimeters</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Enter feet plus leftover inches. One foot is exactly 304.8 mm.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Field label="Feet" value={feet} onChange={setFeet} suffix="ft" />
          <Field label="Inches" value={extraIn} onChange={setExtraIn} suffix="in" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Total inches" value={`${fmt(totalInches, 4)} in`} formula="total in = ft × 12 + in" />
          <Stat label="Millimeters" value={`${fmt(mmFromFtIn, 2)} mm`} formula="mm = (ft × 12 + in) × 25.4" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Inch fractions to millimeters</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common fractions of an inch and their exact millimeter equivalents.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[240px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Inches</th>
                <th className="py-2 font-medium">Millimeters</th>
              </tr>
            </thead>
            <tbody>
              {inRows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.label}</td>
                  <td className="py-2">{fmt(row.mm, 4)} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`${cardClass} md:col-span-2`}>
        <h2 className={titleClass}>Quick reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common millimeter values in decimal inches and as the nearest 1/64 inch.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Millimeters</th>
                <th className="py-2 pr-3 font-medium">Inches</th>
                <th className="py-2 font-medium">Nearest 1/64 in</th>
              </tr>
            </thead>
            <tbody>
              {mmRows.map((row) => (
                <tr
                  key={row.mm}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.mm} mm</td>
                  <td className="py-2 pr-3">{fmt(row.inches, 6)} in</td>
                  <td className="py-2">{row.fraction} in</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
