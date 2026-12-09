"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Solve = "c" | "a" | "b";

function fmt(n: number): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toFixed(4)));
}

const deg = (rad: number) => (rad * 180) / Math.PI;

export function PythagoreanTheoremCalculatorWidget() {
  const [solve, setSolve] = useState<Solve>("c");
  const [a, setA] = useState("3");
  const [b, setB] = useState("4");
  const [c, setC] = useState("5");

  const result = (() => {
    const known: [string, string][] =
      solve === "c" ? [["a", a], ["b", b]] : solve === "a" ? [["b", b], ["c", c]] : [["a", a], ["c", c]];
    if (known.some(([, v]) => v.trim() === "")) {
      return { error: `Enter sides ${known[0][0]} and ${known[1][0]}.` };
    }
    const [p, q] = known.map(([, v]) => Number(v));
    if (!Number.isFinite(p) || !Number.isFinite(q)) return { error: "Enter valid numbers only." };
    if (p <= 0 || q <= 0) return { error: "Side lengths must be greater than 0." };
    let A: number;
    let B: number;
    let C: number;
    let steps: string[];
    if (solve === "c") {
      A = p;
      B = q;
      C = Math.sqrt(A * A + B * B);
      steps = [
        `c² = a² + b² = ${fmt(A)}² + ${fmt(B)}² = ${fmt(A * A)} + ${fmt(B * B)} = ${fmt(A * A + B * B)}`,
        `c = √${fmt(A * A + B * B)} = ${fmt(C)}`,
      ];
    } else {
      const leg = p;
      C = q;
      if (C <= leg) return { error: "The hypotenuse c must be longer than the other side." };
      const other = Math.sqrt(C * C - leg * leg);
      const name = solve;
      const knownName = solve === "a" ? "b" : "a";
      if (solve === "a") {
        B = leg;
        A = other;
      } else {
        A = leg;
        B = other;
      }
      steps = [
        `${name}² = c² − ${knownName}² = ${fmt(C)}² − ${fmt(leg)}² = ${fmt(C * C)} − ${fmt(leg * leg)} = ${fmt(C * C - leg * leg)}`,
        `${name} = √${fmt(C * C - leg * leg)} = ${fmt(other)}`,
      ];
    }
    return {
      a: fmt(A),
      b: fmt(B),
      c: fmt(C),
      solved: solve,
      value: fmt(solve === "c" ? C : solve === "a" ? A : B),
      exact: Number.isInteger(Number(fmt(solve === "c" ? C : solve === "a" ? A : B))),
      steps,
      angleA: fmt(deg(Math.atan2(A, B))),
      angleB: fmt(deg(Math.atan2(B, A))),
      area: fmt((A * B) / 2),
      perimeter: fmt(A + B + C),
    };
  })();

  const options: [Solve, string][] = [
    ["c", "Hypotenuse c"],
    ["a", "Side a"],
    ["b", "Side b"],
  ];
  const fields: [Solve, string, string, (s: string) => void][] = [
    ["a", "Side a (leg)", a, setA],
    ["b", "Side b (leg)", b, setB],
    ["c", "Hypotenuse c", c, setC],
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Choose the side you want to find, then enter the other two sides of the right triangle.
      </p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Side to solve for">
        {options.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={solve === id}
            onClick={() => setSolve(id)}
            className={`rounded-lg border px-3 py-1.5 text-sm ${
              solve === id
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-300 dark:border-zinc-700"
            }`}
          >
            Find {label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {fields
          .filter(([id]) => id !== solve)
          .map(([id, label, val, set]) => (
            <label key={id} className="block text-sm">
              <span className="mb-1 block font-medium">{label}</span>
              <input className={inputClass} inputMode="decimal" value={val} onChange={(e) => set(e.target.value)} />
            </label>
          ))}
      </div>
      {"error" in result ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{result.error}</p>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">{result.solved === "c" ? "Hypotenuse c" : `Side ${result.solved}`}</div>
              <div className="font-mono text-2xl font-semibold">{result.value}</div>
              {!result.exact ? <div className="text-xs text-zinc-500">rounded to 4 decimal places</div> : null}
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Angles</div>
              <div className="font-mono text-sm font-semibold">A = {result.angleA}°</div>
              <div className="font-mono text-sm font-semibold">B = {result.angleB}°</div>
              <div className="font-mono text-sm font-semibold">C = 90°</div>
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Area &amp; perimeter</div>
              <div className="font-mono text-sm font-semibold">Area = {result.area}</div>
              <div className="font-mono text-sm font-semibold">Perimeter = {result.perimeter}</div>
            </div>
          </div>
          <div className="space-y-1 text-sm">
            {result.steps.map((s) => (
              <p key={s} className="font-mono">{s}</p>
            ))}
            <p className="font-mono">Sides: a = {result.a}, b = {result.b}, c = {result.c}</p>
            <p className="text-zinc-600 dark:text-zinc-400">Angle A is opposite side a and angle B is opposite side b.</p>
          </div>
        </div>
      )}
    </div>
  );
}
