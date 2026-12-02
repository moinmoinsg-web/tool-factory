"use client";

import { useMemo, useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const ZERO = BigInt(0);
const ONE = BigInt(1);
const MAXN = BigInt("1000000000000");
const gcd = (a: bigint, b: bigint): bigint => (b === ZERO ? a : gcd(b, a % b));

export function GcfCalculatorWidget() {
  const [text, setText] = useState("48, 18");

  const result = useMemo(() => {
    const parts = text.split(/[\s,;]+/).filter(Boolean);
    if (parts.length < 2) return { error: "Enter at least two whole numbers, separated by commas or spaces." };
    if (parts.length > 20) return { error: "Enter at most 20 numbers." };
    if (parts.some((s) => !/^\d+$/.test(s))) return { error: "Use positive whole numbers only (no decimals or negatives)." };
    const nums = parts.map((s) => BigInt(s));
    if (nums.some((n) => n === ZERO)) return { error: "Numbers must be greater than 0." };
    if (nums.some((n) => n > MAXN)) return { error: "Numbers must be 1,000,000,000,000 or smaller." };
    let g = nums[0];
    let l = ONE;
    for (const n of nums) {
      g = gcd(g, n);
      l = (l * n) / gcd(l, n);
    }
    const steps: string[] = [];
    if (nums.length === 2) {
      let a = nums[0] > nums[1] ? nums[0] : nums[1];
      let b = nums[0] > nums[1] ? nums[1] : nums[0];
      while (b !== ZERO) {
        steps.push(`${a} = ${a / b} × ${b} + ${a % b}`);
        const r = a % b;
        a = b;
        b = r;
      }
    }
    const divisors: string[] = [];
    if (g <= BigInt(1000000)) {
      const gn = Number(g);
      for (let d = 1; d <= gn; d++) if (gn % d === 0) divisors.push(String(d));
    }
    return { gcf: g.toString(), lcm: l.toString(), steps, divisors, nums: nums.map((n) => n.toString()), g };
  }, [text]);

  return (
    <div className="space-y-4">
      <label className="block text-sm">
        Numbers (2 or more, separated by commas or spaces)
        <input className={inputClass} inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {"error" in result ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{result.error}</p>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Greatest common factor (GCF)</div>
              <div className="font-mono text-2xl font-semibold">{result.gcf}</div>
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Least common multiple (LCM)</div>
              <div className="font-mono text-2xl font-semibold">{result.lcm}</div>
            </div>
          </div>
          {result.steps.length > 0 && (
            <div className="text-sm">
              <div className="mb-1 font-medium">Euclidean algorithm steps</div>
              <ul className="space-y-1 font-mono">
                {result.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">The last non-zero remainder is the GCF.</p>
            </div>
          )}
          {result.divisors.length > 0 && (
            <div className="text-sm">
              <div className="mb-1 font-medium">All common factors</div>
              <p className="font-mono">{result.divisors.join(", ")}</p>
            </div>
          )}
          <div className="text-sm">
            <div className="mb-1 font-medium">Simplify a fraction</div>
            <p className="font-mono">
              {result.nums[0]}/{result.nums[1]} = {(BigInt(result.nums[0]) / result.g).toString()}/{(BigInt(result.nums[1]) / result.g).toString()}
              {result.nums.length > 2 ? " (using the GCF of all numbers)" : ""}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
