"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function fmt(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toPrecision(10)));
}

export function MeanMedianModeCalculatorWidget() {
  const [text, setText] = useState("4, 8, 6, 5, 3, 8, 9");

  const result = (() => {
    const parts = text.split(/[\s,;]+/).filter((p) => p !== "");
    if (parts.length === 0) return { error: "Enter at least one number, separated by commas or spaces." };
    const nums = parts.map(Number);
    if (nums.some((n) => !Number.isFinite(n))) return { error: "Enter valid numbers only." };
    const sorted = [...nums].sort((x, y) => x - y);
    const n = sorted.length;
    const sum = sorted.reduce((s, v) => s + v, 0);
    const mean = sum / n;
    const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const counts = new Map<number, number>();
    for (const v of sorted) counts.set(v, (counts.get(v) ?? 0) + 1);
    const maxCount = Math.max(...counts.values());
    const modes = maxCount === 1 ? [] : [...counts.entries()].filter(([, c]) => c === maxCount).map(([v]) => v);
    return {
      n,
      sum: fmt(sum),
      mean: fmt(mean),
      median: fmt(median),
      mode: modes.length ? modes.map(fmt).join(", ") : "No mode",
      modeNote: modes.length ? "appears " + maxCount + " times" : "every value appears once",
      range: fmt(sorted[n - 1] - sorted[0]),
      min: fmt(sorted[0]),
      max: fmt(sorted[n - 1]),
      sorted: sorted.map(fmt).join(", "),
    };
  })();

  return (
    <div className="space-y-4">
      <label className="block text-sm">
        <span className="mb-1 block font-medium">Numbers (separated by commas, spaces or new lines)</span>
        <textarea className={inputClass} rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {"error" in result ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{result.error}</p>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Mean", result.mean],
              ["Median", result.median],
              ["Mode", result.mode],
              ["Range", result.range],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                <div className="text-xs uppercase text-zinc-500">{label}</div>
                <div className="font-mono text-xl font-semibold break-words">{value}</div>
              </div>
            ))}
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-mono">Sorted: {result.sorted}</p>
            <p className="font-mono">Count = {result.n}, Sum = {result.sum}, Min = {result.min}, Max = {result.max}</p>
            <p className="text-zinc-600 dark:text-zinc-400">Mode: {result.modeNote}.</p>
          </div>
        </div>
      )}
    </div>
  );
}
