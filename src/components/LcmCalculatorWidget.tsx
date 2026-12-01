"use client";

import { useMemo, useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const ZERO = BigInt(0);
const ONE = BigInt(1);
const MAXN = BigInt("1000000000000");
const gcd = (a: bigint, b: bigint): bigint => (b === ZERO ? a : gcd(b, a % b));

function factorize(n: bigint): Map<number, number> {
  const out = new Map<number, number>();
  let x = Number(n);
  for (let p = 2; p * p <= x; p++) {
    while (x % p === 0) {
      out.set(p, (out.get(p) ?? 0) + 1);
      x /= p;
    }
  }
  if (x > 1) out.set(x, (out.get(x) ?? 0) + 1);
  return out;
}

const showFactors = (f: Map<number, number>) =>
  f.size === 0 ? "1" : [...f.entries()].map(([p, e]) => (e > 1 ? `${p}^${e}` : `${p}`)).join(" × ");

export function LcmCalculatorWidget() {
  const [text, setText] = useState("12, 18");

  const result = useMemo(() => {
    const parts = text.split(/[\s,;]+/).filter(Boolean);
    if (parts.length < 2) return { error: "Enter at least two whole numbers, separated by commas or spaces." };
    if (parts.length > 20) return { error: "Enter at most 20 numbers." };
    if (parts.some((s) => !/^\d+$/.test(s))) return { error: "Use positive whole numbers only (no decimals or negatives)." };
    const nums = parts.map((s) => BigInt(s));
    if (nums.some((n) => n === ZERO)) return { error: "Numbers must be greater than 0." };
    if (nums.some((n) => n > MAXN)) return { error: "Numbers must be 1,000,000,000,000 or smaller." };
    let l = ONE;
    let g = nums[0];
    for (const n of nums) {
      l = (l * n) / gcd(l, n);
      g = gcd(g, n);
    }
    const factors = nums.map((n) => ({ n: n.toString(), f: showFactors(factorize(n)) }));
    return { lcm: l.toString(), gcf: g.toString(), factors };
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
              <div className="text-xs uppercase text-zinc-500">Least common multiple (LCM)</div>
              <div className="font-mono text-2xl font-semibold">{result.lcm}</div>
            </div>
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-xs uppercase text-zinc-500">Greatest common factor (GCF)</div>
              <div className="font-mono text-2xl font-semibold">{result.gcf}</div>
            </div>
          </div>
          <div className="text-sm">
            <div className="mb-1 font-medium">Prime factorization</div>
            <ul className="space-y-1 font-mono">
              {result.factors.map((x, i) => (
                <li key={i}>{x.n} = {x.f}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
