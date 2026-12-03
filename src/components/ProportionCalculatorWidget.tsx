"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function fmt(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toPrecision(10)));
}

export function ProportionCalculatorWidget() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("4");
  const [c, setC] = useState("15");
  const [d, setD] = useState("");

  const result = (() => {
    const raw = { a, b, c, d };
    const keys = Object.keys(raw) as (keyof typeof raw)[];
    const blanks = keys.filter((k) => raw[k].trim() === "");
    if (blanks.length !== 1) return { error: "Leave exactly one box empty. That is the value to solve for." };
    const v: Record<string, number> = {};
    for (const k of keys) {
      if (raw[k].trim() === "") continue;
      const n = Number(raw[k]);
      if (!Number.isFinite(n)) return { error: "Enter valid numbers only." };
      v[k] = n;
    }
    const unknown = blanks[0];
    let x: number;
    let formula: string;
    if (unknown === "a") {
      if (v.d === 0) return { error: "D cannot be 0 when solving for A." };
      x = (v.b * v.c) / v.d;
      formula = `A = (B × C) ÷ D = (${fmt(v.b)} × ${fmt(v.c)}) ÷ ${fmt(v.d)}`;
    } else if (unknown === "b") {
      if (v.c === 0) return { error: "C cannot be 0 when solving for B." };
      x = (v.a * v.d) / v.c;
      formula = `B = (A × D) ÷ C = (${fmt(v.a)} × ${fmt(v.d)}) ÷ ${fmt(v.c)}`;
    } else if (unknown === "c") {
      if (v.b === 0) return { error: "B cannot be 0 when solving for C." };
      x = (v.a * v.d) / v.b;
      formula = `C = (A × D) ÷ B = (${fmt(v.a)} × ${fmt(v.d)}) ÷ ${fmt(v.b)}`;
    } else {
      if (v.a === 0) return { error: "A cannot be 0 when solving for D." };
      x = (v.b * v.c) / v.a;
      formula = `D = (B × C) ÷ A = (${fmt(v.b)} × ${fmt(v.c)}) ÷ ${fmt(v.a)}`;
    }
    const full = { ...v, [unknown]: x } as Record<string, number>;
    return {
      unknown: unknown.toUpperCase(),
      value: fmt(x),
      formula,
      cross: `A × D = ${fmt(full.a * full.d)} and B × C = ${fmt(full.b * full.c)}`,
      line: `${fmt(full.a)} / ${fmt(full.b)} = ${fmt(full.c)} / ${fmt(full.d)}`,
    };
  })();

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Solve A / B = C / D. Fill in any three values and leave one box empty.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["A", a, setA],
          ["B", b, setB],
          ["C", c, setC],
          ["D", d, setD],
        ].map(([label, val, set]) => (
          <label key={label as string} className="block text-sm">
            <span className="mb-1 block font-medium">{label as string}</span>
            <input
              className={inputClass}
              inputMode="decimal"
              value={val as string}
              placeholder="solve"
              onChange={(e) => (set as (s: string) => void)(e.target.value)}
            />
          </label>
        ))}
      </div>
      {"error" in result ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{result.error}</p>
      ) : (
        <div className="space-y-3">
          <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <div className="text-xs uppercase text-zinc-500">Missing value {result.unknown}</div>
            <div className="font-mono text-2xl font-semibold">{result.value}</div>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-mono">{result.line}</p>
            <p className="font-mono">{result.formula} = {result.value}</p>
            <p className="text-zinc-600 dark:text-zinc-400">Cross-products check: {result.cross}.</p>
          </div>
        </div>
      )}
    </div>
  );
}
