"use client";

import { useMemo, useState } from "react";

/** One foot is exactly 12 inches. */
export const INCHES_PER_FOOT = 12;

export function inchesToFeet(inches: number) {
  return inches / INCHES_PER_FOOT;
}

export function feetToInches(feet: number) {
  return feet * INCHES_PER_FOOT;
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

/** Total inches as whole feet plus leftover inches. */
export function feetAndInches(totalInches: number) {
  if (!Number.isFinite(totalInches)) return "—";
  const sign = totalInches < 0 ? "-" : "";
  const abs = Math.abs(totalInches);
  let whole = Math.floor(abs / INCHES_PER_FOOT);
  let inches = abs - whole * INCHES_PER_FOOT;
  if (inches >= 11.99995) {
    whole += 1;
    inches = 0;
  }
  return `${sign}${whole} ft ${fmt(inches, 4)} in`;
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

const QUICK_IN = [1, 3, 6, 9, 12, 18, 24, 30, 36, 48, 60, 72, 96, 120];
const QUICK_FT = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10];

export function InchesToFeetWidget() {
  const [inches, setInches] = useState("30");
  const [feet, setFeet] = useState("5");
  const [ftPart, setFtPart] = useState("5");
  const [inPart, setInPart] = useState("6");

  const inchesVal = num(inches);
  const feetFromInches = inchesToFeet(inchesVal);

  const feetVal = num(feet);
  const inchesFromFeet = feetToInches(feetVal);

  const ftPartVal = num(ftPart);
  const inPartVal = num(inPart);
  const combinedInches = ftPartVal * INCHES_PER_FOOT + inPartVal;

  const inRows = useMemo(
    () =>
      QUICK_IN.map((value) => ({
        inches: value,
        feet: inchesToFeet(value),
        mixed: feetAndInches(value),
        cm: value * 2.54,
      })),
    [],
  );
  const ftRows = useMemo(
    () =>
      QUICK_FT.map((value) => ({
        feet: value,
        inches: feetToInches(value),
        yards: value / 3,
      })),
    [],
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={cardClass}>
        <h2 className={titleClass}>Inches to feet</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Divide inches by 12 to get decimal feet. The same length is also shown as whole feet plus leftover inches.
        </p>
        <div className="mt-4">
          <Field label="Inches" value={inches} onChange={setInches} suffix="in" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Decimal feet" value={`${fmt(feetFromInches, 6)} ft`} formula="ft = in ÷ 12" />
          <Stat label="Feet and inches" value={feetAndInches(inchesVal)} formula="whole ft = floor(in ÷ 12)" />
          <Stat label="Yards" value={`${fmt(inchesVal / 36, 6)} yd`} formula="yd = in ÷ 36" />
          <Stat label="Centimeters" value={`${fmt(inchesVal * 2.54, 4)} cm`} formula="cm = in × 2.54" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Feet to inches</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Multiply feet by 12 to get inches. Decimal feet such as 1.5 and 5.25 both work.
        </p>
        <div className="mt-4">
          <Field label="Feet" value={feet} onChange={setFeet} suffix="ft" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Inches" value={`${fmt(inchesFromFeet, 4)} in`} formula="in = ft × 12" />
          <Stat label="Feet and inches" value={feetAndInches(inchesFromFeet)} formula="in leftover = (ft − whole ft) × 12" />
          <Stat label="Yards" value={`${fmt(feetVal / 3, 6)} yd`} formula="yd = ft ÷ 3" />
          <Stat label="Centimeters" value={`${fmt(inchesFromFeet * 2.54, 4)} cm`} formula="cm = in × 2.54" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Feet and inches to total inches</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Enter whole feet and leftover inches separately. Multiply the feet by 12 and add the leftover inches.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Field label="Feet" value={ftPart} onChange={setFtPart} suffix="ft" />
          <Field label="Inches" value={inPart} onChange={setInPart} suffix="in" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Total inches" value={`${fmt(combinedInches, 4)} in`} formula="in = ft × 12 + in" />
          <Stat label="Decimal feet" value={`${fmt(combinedInches / 12, 6)} ft`} formula="ft = total in ÷ 12" />
          <Stat label="Yards" value={`${fmt(combinedInches / 36, 6)} yd`} formula="yd = in ÷ 36" />
          <Stat label="Centimeters" value={`${fmt(combinedInches * 2.54, 4)} cm`} formula="cm = in × 2.54" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Inches to feet reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common inch values in decimal feet, as feet plus inches, and in centimeters.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Inches</th>
                <th className="py-2 pr-3 font-medium">Decimal feet</th>
                <th className="py-2 pr-3 font-medium">Feet and inches</th>
                <th className="py-2 font-medium">Centimeters</th>
              </tr>
            </thead>
            <tbody>
              {inRows.map((row) => (
                <tr
                  key={row.inches}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.inches} in</td>
                  <td className="py-2 pr-3">{fmt(row.feet, 4)} ft</td>
                  <td className="py-2 pr-3">{row.mixed}</td>
                  <td className="py-2">{fmt(row.cm, 2)} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`${cardClass} md:col-span-2`}>
        <h2 className={titleClass}>Feet to inches reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common foot values in inches and yards.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[240px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Feet</th>
                <th className="py-2 pr-3 font-medium">Inches</th>
                <th className="py-2 font-medium">Yards</th>
              </tr>
            </thead>
            <tbody>
              {ftRows.map((row) => (
                <tr
                  key={row.feet}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.feet} ft</td>
                  <td className="py-2 pr-3">{fmt(row.inches, 4)} in</td>
                  <td className="py-2">{fmt(row.yards, 4)} yd</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
