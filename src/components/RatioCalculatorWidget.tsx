"use client";

import { useMemo, useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const fmt = (n: number) => Number(n.toPrecision(10)).toString();

// Scale decimals to integers so 1.5 : 2 becomes 3 : 4.
function toInts(vals: number[]): number[] {
  const dec = Math.max(...vals.map((v) => (String(v).split(".")[1] || "").length), 0);
  const k = Math.pow(10, Math.min(dec, 6));
  return vals.map((v) => Math.round(v * k));
}

export function RatioCalculatorWidget() {
  const [mode, setMode] = useState<"simplify" | "solve">("simplify");
  const [a, setA] = useState("12");
  const [b, setB] = useState("18");
  const [c, setC] = useState("");
  const [sa, setSa] = useState("3");
  const [sb, setSb] = useState("4");
  const [sc, setSc] = useState("15");
  const [sd, setSd] = useState("");

  const simplify = useMemo(() => {
    const vals = [a, b, c].filter((s) => s.trim() !== "").map(Number);
    if (vals.length < 2) return { error: "Enter at least two values (A and B)." };
    if (a.trim() === "" || b.trim() === "") return { error: "Enter values for A and B." };
    if (vals.some((v) => !Number.isFinite(v) || v < 0)) return { error: "Values must be numbers of 0 or more." };
    if (vals.every((v) => v === 0)) return { error: "At least one value must be greater than 0." };
    const ints = toInts(vals);
    const g = ints.reduce((x, y) => gcd(x, y));
    const simple = ints.map((v) => v / g);
    return { simple, decimal: vals[1] === 0 ? null : vals[0] / vals[1], pct: simple.length === 2 ? (simple[0] / (simple[0] + simple[1])) * 100 : null };
  }, [a, b, c]);

  const solve = useMemo(() => {
    const filled = [sa, sb, sc, sd].map((s) => s.trim() !== "");
    if (filled.filter(Boolean).length !== 3) return { error: "Fill exactly three of the four boxes and leave one empty." };
    const [A, B, C, D] = [sa, sb, sc, sd].map(Number);
    const nums = [A, B, C, D].filter((_, i) => filled[i]);
    if (nums.some((v) => !Number.isFinite(v) || v < 0)) return { error: "Values must be numbers of 0 or more." };
    let missing: number, label: string;
    if (!filled[3]) { if (A === 0) return { error: "A cannot be 0." }; missing = (B * C) / A; label = "D"; }
    else if (!filled[2]) { if (B === 0) return { error: "B cannot be 0." }; missing = (A * D) / B; label = "C"; }
    else if (!filled[1]) { if (C === 0) return { error: "C cannot be 0." }; missing = (A * D) / C; label = "B"; }
    else { if (D === 0) return { error: "D cannot be 0." }; missing = (B * C) / D; label = "A"; }
    return { missing, label };
  }, [sa, sb, sc, sd]);

  const tab = (m: "simplify" | "solve", text: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      className={"rounded-lg border px-3 py-1 text-sm " + (mode === m ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900" : "border-zinc-300 dark:border-zinc-700")}
    >
      {text}
    </button>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">{tab("simplify", "Simplify a ratio")}{tab("solve", "Solve A : B = C : D")}</div>
      {mode === "simplify" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="text-sm">A<input className={inputClass} inputMode="decimal" value={a} onChange={(e) => setA(e.target.value)} /></label>
            <label className="text-sm">B<input className={inputClass} inputMode="decimal" value={b} onChange={(e) => setB(e.target.value)} /></label>
            <label className="text-sm">C (optional)<input className={inputClass} inputMode="decimal" value={c} onChange={(e) => setC(e.target.value)} /></label>
          </div>
          {"error" in simplify ? (
            <p className="text-sm text-red-600">{simplify.error}</p>
          ) : (
            <dl className="grid gap-2 rounded-lg border border-zinc-200 p-4 text-sm sm:grid-cols-2 dark:border-zinc-800">
              <div><dt className="text-zinc-500">Simplified ratio</dt><dd className="font-mono text-lg">{simplify.simple.join(" : ")}</dd></div>
              {simplify.decimal !== null && <div><dt className="text-zinc-500">A ÷ B</dt><dd className="font-mono text-lg">{fmt(simplify.decimal)}</dd></div>}
              {simplify.pct !== null && <div className="sm:col-span-2 text-zinc-500">First part is {simplify.pct.toFixed(2)}% of the total.</div>}
            </dl>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-2 font-mono">
            <input aria-label="A" className={inputClass + " !w-24"} inputMode="decimal" value={sa} onChange={(e) => setSa(e.target.value)} />
            <span>:</span>
            <input aria-label="B" className={inputClass + " !w-24"} inputMode="decimal" value={sb} onChange={(e) => setSb(e.target.value)} />
            <span>=</span>
            <input aria-label="C" className={inputClass + " !w-24"} inputMode="decimal" value={sc} onChange={(e) => setSc(e.target.value)} />
            <span>:</span>
            <input aria-label="D" className={inputClass + " !w-24"} inputMode="decimal" value={sd} onChange={(e) => setSd(e.target.value)} />
          </div>
          {"error" in solve ? (
            <p className="text-sm text-red-600">{solve.error}</p>
          ) : (
            <p className="rounded-lg border border-zinc-200 p-4 font-mono text-lg dark:border-zinc-800">{solve.label} = {fmt(solve.missing)}</p>
          )}
        </>
      )}
    </div>
  );
}
