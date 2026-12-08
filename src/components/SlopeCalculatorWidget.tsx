"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function fmt(n: number): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toPrecision(10)));
}

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Simplified fraction rise/run when both are integers (after scaling decimals), else null. */
function fraction(rise: number, run: number): string | null {
  for (let scale = 1; scale <= 1e6; scale *= 10) {
    const r = Math.round(rise * scale);
    const u = Math.round(run * scale);
    if (Math.abs(r - rise * scale) < 1e-9 && Math.abs(u - run * scale) < 1e-9) {
      const g = gcd(r, u) || 1;
      let num = r / g;
      let den = u / g;
      if (den < 0) {
        num = -num;
        den = -den;
      }
      return den === 1 ? String(num) : `${num}/${den}`;
    }
  }
  return null;
}

export function SlopeCalculatorWidget() {
  const [x1, setX1] = useState("1");
  const [y1, setY1] = useState("2");
  const [x2, setX2] = useState("4");
  const [y2, setY2] = useState("8");

  const result = (() => {
    const raw = [x1, y1, x2, y2];
    if (raw.some((s) => s.trim() === "")) return { error: "Enter both points: x₁, y₁, x₂ and y₂." };
    const [a, b, c, d] = raw.map(Number);
    if (![a, b, c, d].every(Number.isFinite)) return { error: "Enter valid numbers only." };
    if (a === c && b === d) return { error: "The two points are the same. Enter two different points." };
    const rise = d - b;
    const run = c - a;
    const distance = Math.hypot(run, rise);
    const midpoint = `(${fmt((a + c) / 2)}, ${fmt((b + d) / 2)})`;
    if (run === 0) {
      return {
        vertical: true as const,
        rise: fmt(rise),
        run: "0",
        equation: `x = ${fmt(a)}`,
        distance: fmt(distance),
        midpoint,
      };
    }
    const m = rise / run;
    const intercept = b - m * a;
    const frac = fraction(rise, run);
    const sign = intercept < 0 ? "−" : "+";
    const mText = fmt(m);
    const equation =
      m === 0
        ? `y = ${fmt(intercept)}`
        : intercept === 0
          ? `y = ${mText}x`
          : `y = ${mText}x ${sign} ${fmt(Math.abs(intercept))}`;
    return {
      vertical: false as const,
      slope: mText,
      fraction: frac,
      rise: fmt(rise),
      run: fmt(run),
      intercept: fmt(intercept),
      equation,
      angle: fmt(Number(((Math.atan(m) * 180) / Math.PI).toFixed(4))),
      grade: fmt(Number((m * 100).toFixed(4))),
      distance: fmt(distance),
      midpoint,
      kind: m > 0 ? "rising (positive slope)" : m < 0 ? "falling (negative slope)" : "horizontal (zero slope)",
    };
  })();

  const fields: [string, string, (s: string) => void][] = [
    ["x₁", x1, setX1],
    ["y₁", y1, setY1],
    ["x₂", x2, setX2],
    ["y₂", y2, setY2],
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Enter two points (x₁, y₁) and (x₂, y₂) to find the slope of the line through them.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {fields.map(([label, val, set]) => (
          <label key={label} className="block text-sm">
            <span className="mb-1 block font-medium">{label}</span>
            <input className={inputClass} inputMode="decimal" value={val} onChange={(e) => set(e.target.value)} />
          </label>
        ))}
      </div>
      {"error" in result ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{result.error}</p>
      ) : result.vertical ? (
        <div className="space-y-3">
          <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <div className="text-xs uppercase text-zinc-500">Slope (m)</div>
            <div className="font-mono text-2xl font-semibold">Undefined</div>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-mono">Rise = {result.rise}, run = 0, so the line is vertical.</p>
            <p className="font-mono">Equation: {result.equation}</p>
            <p className="font-mono">Distance between points: {result.distance}</p>
            <p className="font-mono">Midpoint: {result.midpoint}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Slope (m)</div>
              <div className="font-mono text-2xl font-semibold">{result.slope}</div>
              {result.fraction && result.fraction !== result.slope ? (
                <div className="font-mono text-sm text-zinc-500">= {result.fraction}</div>
              ) : null}
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Equation</div>
              <div className="font-mono text-lg font-semibold">{result.equation}</div>
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Angle</div>
              <div className="font-mono text-lg font-semibold">{result.angle}°</div>
            </div>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-mono">m = (y₂ − y₁) ÷ (x₂ − x₁) = {result.rise} ÷ {result.run} = {result.slope}</p>
            <p className="font-mono">y-intercept b = y₁ − m × x₁ = {result.intercept}</p>
            <p className="font-mono">Grade: {result.grade}% · Distance: {result.distance} · Midpoint: {result.midpoint}</p>
            <p className="text-zinc-600 dark:text-zinc-400">The line is {result.kind}.</p>
          </div>
        </div>
      )}
    </div>
  );
}
