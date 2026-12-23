"use client";

import { useMemo, useState } from "react";

/** Avoirdupois ounce: 1 oz = 28.349523125 g exactly. */
export const GRAMS_PER_OUNCE = 28.349523125;

export function gramsToOunces(grams: number) {
  return grams / GRAMS_PER_OUNCE;
}

export function ouncesToGrams(ounces: number) {
  return ounces * GRAMS_PER_OUNCE;
}

function num(value: string) {
  if (value.trim() === "") return NaN;
  return Number(value.replace(/,/g, ""));
}

function fmt(value: number, digits = 4) {
  if (!Number.isFinite(value)) return "\u2014";
  const rounded = Number(value.toFixed(digits));
  return rounded.toLocaleString(undefined, { maximumFractionDigits: digits });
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

/** Nearest 1/denominator ounce, reduced, as a mixed number. */
export function nearestOunceFraction(ounces: number, denominator: number) {
  if (!Number.isFinite(ounces)) return "\u2014";
  const sign = ounces < 0 ? "-" : "";
  const parts = Math.round(Math.abs(ounces) * denominator);
  const whole = Math.floor(parts / denominator);
  let numerator = parts % denominator;
  if (numerator === 0) return `${sign}${whole}`;
  let den = denominator;
  const divisor = gcd(numerator, den);
  numerator /= divisor;
  den /= divisor;
  if (whole === 0) return `${sign}${numerator}/${den}`;
  return `${sign}${whole} ${numerator}/${den}`;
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

const QUICK_G = [1, 5, 10, 25, 28.35, 50, 100, 200, 250, 454, 500, 1000];
const QUICK_OZ = [0.25, 0.5, 1, 2, 4, 8, 16];

export function GramsToOuncesWidget() {
  const [grams, setGrams] = useState("100");
  const [ounces, setOunces] = useState("4");

  const gramsVal = num(grams);
  const ouncesFromGrams = gramsToOunces(gramsVal);

  const ouncesVal = num(ounces);
  const gramsFromOunces = ouncesToGrams(ouncesVal);

  const gRows = useMemo(
    () =>
      QUICK_G.map((value) => ({
        grams: value,
        ounces: gramsToOunces(value),
        fraction: nearestOunceFraction(gramsToOunces(value), 16),
        pounds: gramsToOunces(value) / 16,
      })),
    [],
  );
  const ozRows = useMemo(
    () =>
      QUICK_OZ.map((value) => ({
        ounces: value,
        grams: ouncesToGrams(value),
        kg: ouncesToGrams(value) / 1000,
        pounds: value / 16,
      })),
    [],
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={cardClass}>
        <h2 className={titleClass}>Grams to ounces</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Divide grams by 28.349523125 to get avoirdupois ounces. One ounce is exactly 28.349523125 grams.
        </p>
        <div className="mt-4">
          <Field label="Grams" value={grams} onChange={setGrams} suffix="g" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Ounces" value={`${fmt(ouncesFromGrams, 4)} oz`} formula="oz = g \u00f7 28.349523125" />
          <Stat
            label="Nearest 1/16 ounce"
            value={`${nearestOunceFraction(ouncesFromGrams, 16)} oz`}
            formula="round(oz \u00d7 16) / 16"
          />
          <Stat
            label="Nearest 1/8 ounce"
            value={`${nearestOunceFraction(ouncesFromGrams, 8)} oz`}
            formula="round(oz \u00d7 8) / 8"
          />
          <Stat label="Kilograms" value={`${fmt(gramsVal / 1000, 6)} kg`} formula="kg = g \u00f7 1000" />
          <Stat label="Pounds" value={`${fmt(ouncesFromGrams / 16, 4)} lb`} formula="lb = oz \u00f7 16" />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Ounces to grams</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Multiply avoirdupois ounces by 28.349523125 to get grams. The result is also shown in kilograms and pounds.
        </p>
        <div className="mt-4">
          <Field label="Ounces" value={ounces} onChange={setOunces} suffix="oz" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Stat label="Grams" value={`${fmt(gramsFromOunces, 4)} g`} formula="g = oz \u00d7 28.349523125" />
          <Stat label="Kilograms" value={`${fmt(gramsFromOunces / 1000, 6)} kg`} formula="kg = g \u00f7 1000" />
          <Stat label="Pounds" value={`${fmt(ouncesVal / 16, 4)} lb`} formula="lb = oz \u00f7 16" />
          <Stat
            label="Nearest 1/16 ounce"
            value={`${nearestOunceFraction(ouncesVal, 16)} oz`}
            formula="round(oz \u00d7 16) / 16"
          />
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Ounces to grams reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common ounce values in grams, kilograms and pounds.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[240px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Ounces</th>
                <th className="py-2 pr-3 font-medium">Grams</th>
                <th className="py-2 pr-3 font-medium">Kilograms</th>
                <th className="py-2 font-medium">Pounds</th>
              </tr>
            </thead>
            <tbody>
              {ozRows.map((row) => (
                <tr
                  key={row.ounces}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.ounces} oz</td>
                  <td className="py-2 pr-3">{fmt(row.grams, 4)} g</td>
                  <td className="py-2 pr-3">{fmt(row.kg, 6)} kg</td>
                  <td className="py-2">{fmt(row.pounds, 4)} lb</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>Grams to ounces reference</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Common gram values in decimal ounces, as the nearest 1/16 ounce, and in pounds.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="py-2 pr-3 font-medium">Grams</th>
                <th className="py-2 pr-3 font-medium">Ounces</th>
                <th className="py-2 pr-3 font-medium">Nearest 1/16 oz</th>
                <th className="py-2 font-medium">Pounds</th>
              </tr>
            </thead>
            <tbody>
              {gRows.map((row) => (
                <tr
                  key={row.grams}
                  className="border-b border-zinc-100 tabular-nums text-zinc-800 dark:border-zinc-900 dark:text-zinc-200"
                >
                  <td className="py-2 pr-3">{row.grams} g</td>
                  <td className="py-2 pr-3">{fmt(row.ounces, 4)} oz</td>
                  <td className="py-2 pr-3">{row.fraction} oz</td>
                  <td className="py-2">{fmt(row.pounds, 4)} lb</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
