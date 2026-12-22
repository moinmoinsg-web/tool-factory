"use client";

import { useMemo, useState } from "react";

/** International foot: 1 ft = 0.3048 m exactly (since 1959). */
export const METERS_PER_FOOT = 0.3048;

export function feetToMeters(feet: number) {
  return feet * METERS_PER_FOOT;
}

export function metersToFeet(meters: number) {
  return meters / METERS_PER_FOOT;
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

/** Decimal feet as whole feet plus leftover inches. */
export function feetAndInches(feet: number) {
  if (!Number.isFinite(feet)) return "—";
  const sign = feet < 0 ? "-" : "";
  const abs = Math.abs(feet);
  let whole = Math.floor(abs);
  let inches = (abs - whole) * 12;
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

const QUICK_FT = [0.5, 1, 2, 3, 5, 6, 8, 10, 12, 20, 25, 50, 100];
const QUICK_M = [0.5, 1, 1.5, 1.8, 2, 3, 5, 10, 100];

export function FeetToMetersWidget() {
  const [feet, setFeet] = useState("5");
  const [ftPart, setFtPart] = useState("5");
  const [inPart, setInPart] = useState("6");
  const [meters, setMeters] = useState("1");

  const feetVal = num(feet);
  const metersFromFeet = feetToMeters(feetVal);

  const ftPartVal = num(ftPart);
  const inPartVal = num(inPart);
  const combinedFeet = ftPartVal + inPartVal / 12;
  const metersFromFtIn = feetToMeters(combinedFeet);

  const metersVal = num(meters);
  const feetFromMeters = metersToFeet(metersVal);

  const ftRows = useMemo(
    () =>
      QUICK_FT.map((value) => ({
        feet: value,
        meters: feetToMeters(value),
        cm: feetToMeters(value) * 100,
      })),
    [],
  );
  const mRows = useMemo(
    () =>
      QUICK_M.map((value) => ({
        meters: value,
        feet: metersToFeet(value),
        mixed: feetAndInches(metersToFeet(value)),
      })),
    [],
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={cardClass}>
        <h2 className={titleClass}>Feet to meters</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Multiply feet by 0.3048 to get meters. One international foot is exactly 0.3048 meters.
        </p>
        <div className="mt-4">
          <Field label="Feet" value={feet} onChange={setFeet} suffix="ft" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Meters" value={`${fmt(metersFromFeet, 6)} m`} formula="m = ft × 0.3048" />
          <Stat label="Centimeters" value={`${fmt(metersFromFeet * 100, 4)} cm`} formula="cm = m × 100" />
          <Stat label="Millimeters" value={`${fmt(metersFromFeet * 1000, 3)} mm`} formula="mm = m × 1000" />
          <Stat label="Yards" value={`${fmt(feetVal / 3, 6)} yd`} formula="yd = ft ÷ 3" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Feet and inches to meters</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Enter whole feet and leftover inches separately. The converter turns them into decimal feet, then multiplies by 0.3048.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Field label="Feet" value={ftPart} onChange={setFtPart} suffix="ft" />
          <Field label="Inches" value={inPart} onChange={setInPart} suffix="in" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Decimal feet" value={`${fmt(combinedFeet, 6)} ft`} formula="ft = whole ft + in ÷ 12" />
          <Stat label="Meters" value={`${fmt(metersFromFtIn, 6)} m`} formula="m = (ft + in ÷ 12) × 0.3048" />
          <Stat label="Centimeters" value={`${fmt(metersFromFtIn * 100, 4)} cm`} formula="cm = m × 100" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Meters to feet</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Divide meters by 0.3048 to get feet. The result is also shown as feet plus inches.
        </p>
        <div className="mt-4">
          <Field label="Meters" value={meters} onChange={setMeters} suffix="m" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Feet" value={`${fmt(feetFromMeters, 6)} ft`} formula="ft = m ÷ 0.3048" />
          <Stat label="Feet and inches" value={feetAndInches(feetFromMeters)} formula="in = (ft − whole ft) × 12" />
          <Stat label="Centimeters" value={`${fmt(metersVal * 100, 4)} cm`} formula="cm = m × 100" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Meters to feet reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common meter values in decimal feet and as feet plus inches.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[240px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Meters</th>
                <th className="py-2 pr-3 font-medium">Feet</th>
                <th className="py-2 font-medium">Feet and inches</th>
              </tr>
            </thead>
            <tbody>
              {mRows.map((row) => (
                <tr
                  key={row.meters}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.meters} m</td>
                  <td className="py-2 pr-3">{fmt(row.feet, 6)} ft</td>
                  <td className="py-2">{row.mixed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`${cardClass} md:col-span-2`}>
        <h2 className={titleClass}>Quick reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common foot values in meters and centimeters.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Feet</th>
                <th className="py-2 pr-3 font-medium">Meters</th>
                <th className="py-2 font-medium">Centimeters</th>
              </tr>
            </thead>
            <tbody>
              {ftRows.map((row) => (
                <tr
                  key={row.feet}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.feet} ft</td>
                  <td className="py-2 pr-3">{fmt(row.meters, 6)} m</td>
                  <td className="py-2">{fmt(row.cm, 4)} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
