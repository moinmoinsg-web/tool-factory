"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";
const labelClass = "block text-sm font-medium text-zinc-700 dark:text-zinc-300";

type DayRow = { day: string; start: string; end: string; brk: string };

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const DEFAULT_ROWS: DayRow[] = WEEKDAYS.map((day, i) =>
  i < 5
    ? { day, start: "08:00", end: "17:00", brk: "30" }
    : { day, start: "", end: "", brk: "" },
);

/** "HH:MM" → minutes since midnight, or null if blank/invalid. */
function parseTime(v: string): number | null {
  const m = /^(\d{1,2}):(\d{2})/.exec(v.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

function fmtHM(minutes: number): string {
  const m = Math.round(minutes);
  const h = Math.floor(m / 60);
  const r = m % 60;
  return `${h} h ${String(r).padStart(2, "0")} min`;
}

function fmtDec(minutes: number): string {
  return (minutes / 60).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function money(n: number): string {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function num(v: string): number | null {
  if (v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

export function TimeCardCalculatorWidget() {
  const [rows, setRows] = useState<DayRow[]>(DEFAULT_ROWS);
  const [rounding, setRounding] = useState("0");
  const [otAfter, setOtAfter] = useState("40");
  const [rate, setRate] = useState("");
  const [otMult, setOtMult] = useState("1.5");

  const update = (i: number, key: keyof DayRow, v: string) =>
    setRows((prev) => prev.map((r, j) => (j === i ? { ...r, [key]: v } : r)));

  const addRow = () =>
    setRows((prev) => [...prev, { day: `Day ${prev.length + 1}`, start: "", end: "", brk: "" }]);

  const reset = () => {
    setRows(DEFAULT_ROWS);
    setRounding("0");
    setOtAfter("40");
    setRate("");
    setOtMult("1.5");
  };

  const step = Number(rounding);
  let error: string | null = null;
  let total = 0;
  let daysWorked = 0;
  const results: { index: number; day: string; minutes: number; overnight: boolean; rounded: number }[] = [];

  rows.forEach((r, i) => {
    if (error) return;
    const s = parseTime(r.start);
    const e = parseTime(r.end);
    if (r.start.trim() === "" && r.end.trim() === "") return;
    if (s === null || e === null) {
      error = `${r.day}: enter both a start time and an end time.`;
      return;
    }
    const overnight = e < s;
    let span = e - s;
    if (overnight) span += 24 * 60;
    if (span === 0) {
      error = `${r.day}: the start and end times are the same.`;
      return;
    }
    const b = r.brk.trim() === "" ? 0 : num(r.brk);
    if (b === null || Number.isNaN(b) || b < 0) {
      error = `${r.day}: break minutes must be zero or more.`;
      return;
    }
    if (b >= span) {
      error = `${r.day}: the break is as long as, or longer than, the shift.`;
      return;
    }
    const worked = span - b;
    const rounded = step > 0 ? Math.round(worked / step) * step : worked;
    total += rounded;
    daysWorked += 1;
    results.push({ index: i, day: r.day, minutes: worked, overnight, rounded });
  });

  const otLimit = otAfter.trim() === "" ? null : num(otAfter);
  if (!error && otLimit !== null && (Number.isNaN(otLimit) || otLimit < 0)) {
    error = "Overtime threshold must be zero or more hours.";
  }
  const rateNum = num(rate);
  if (!error && rateNum !== null && (Number.isNaN(rateNum) || rateNum < 0)) {
    error = "Hourly rate must be zero or more.";
  }
  const mult = otMult.trim() === "" ? 1.5 : num(otMult);
  if (!error && (mult === null || Number.isNaN(mult) || mult < 1)) {
    error = "Overtime multiplier must be 1 or more (1.5 = time and a half).";
  }

  const thresholdMin = otLimit === null ? null : otLimit * 60;
  const overtime = thresholdMin === null ? 0 : Math.max(0, total - thresholdMin);
  const regular = total - overtime;
  const hasPay = rateNum !== null && !Number.isNaN(rateNum) && rateNum >= 0;
  const regPay = hasPay ? (regular / 60) * rateNum : 0;
  const otPay = hasPay ? (overtime / 60) * rateNum * (mult ?? 1.5) : 0;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the start time, end time and unpaid break for each day. Leave days off blank. If the end time is
        earlier than the start time, the shift is treated as an overnight shift.
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="text-xs text-zinc-600 dark:text-zinc-400">
              <th className="py-1 pr-2 font-medium">Day</th>
              <th className="py-1 pr-2 font-medium">Start</th>
              <th className="py-1 pr-2 font-medium">End</th>
              <th className="py-1 pr-2 font-medium">Unpaid break (min)</th>
              <th className="py-1 font-medium">Hours worked</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const res = results.find((x) => x.index === i);
              return (
                <tr key={`${r.day}-${i}`} className="border-t border-zinc-100 dark:border-zinc-900">
                  <td className="py-1.5 pr-2">
                    <input
                      aria-label={`Day ${i + 1} label`}
                      value={r.day}
                      onChange={(e) => update(i, "day", e.target.value)}
                      className={`${inputClass} min-w-[90px]`}
                    />
                  </td>
                  <td className="py-1.5 pr-2">
                    <input
                      type="time"
                      aria-label={`${r.day} start time`}
                      value={r.start}
                      onChange={(e) => update(i, "start", e.target.value)}
                      className={inputClass}
                    />
                  </td>
                  <td className="py-1.5 pr-2">
                    <input
                      type="time"
                      aria-label={`${r.day} end time`}
                      value={r.end}
                      onChange={(e) => update(i, "end", e.target.value)}
                      className={inputClass}
                    />
                  </td>
                  <td className="py-1.5 pr-2">
                    <input
                      type="number"
                      min="0"
                      inputMode="numeric"
                      aria-label={`${r.day} unpaid break in minutes`}
                      value={r.brk}
                      onChange={(e) => update(i, "brk", e.target.value)}
                      className={inputClass}
                    />
                  </td>
                  <td className="py-1.5 font-mono text-xs">
                    {res
                      ? `${fmtHM(res.rounded)} (${fmtDec(res.rounded)})${res.overnight ? " · overnight" : ""}${
                          step > 0 && res.rounded !== res.minutes ? ` · actual ${fmtHM(res.minutes)}` : ""
                        }`
                      : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={addRow}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          + Add day
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Reset
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className={labelClass}>
          Round each day to
          <select value={rounding} onChange={(e) => setRounding(e.target.value)} className={`mt-1 ${inputClass}`}>
            <option value="0">No rounding (exact minutes)</option>
            <option value="5">Nearest 5 minutes</option>
            <option value="6">Nearest 6 minutes (1/10 hour)</option>
            <option value="15">Nearest 15 minutes (1/4 hour)</option>
          </select>
        </label>
        <label className={labelClass}>
          Overtime after (hours per period)
          <input
            type="number"
            min="0"
            step="0.25"
            inputMode="decimal"
            value={otAfter}
            onChange={(e) => setOtAfter(e.target.value)}
            placeholder="Leave blank for no overtime"
            className={`mt-1 ${inputClass}`}
          />
        </label>
        <label className={labelClass}>
          Hourly rate (optional)
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 20"
            className={`mt-1 ${inputClass}`}
          />
        </label>
        <label className={labelClass}>
          Overtime multiplier
          <input
            type="number"
            min="1"
            step="0.1"
            inputMode="decimal"
            value={otMult}
            onChange={(e) => setOtMult(e.target.value)}
            className={`mt-1 ${inputClass}`}
          />
        </label>
      </div>

      <div className="mt-6">
        {error ? (
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
            {error}
          </p>
        ) : (
          <div className="space-y-3" aria-live="polite">
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Total hours worked</p>
              <p className="font-mono text-2xl font-semibold">{fmtHM(total)}</p>
              <p className="text-xs text-zinc-500">
                {fmtDec(total)} decimal hours · {daysWorked} day{daysWorked === 1 ? "" : "s"} worked
                {daysWorked > 0 ? ` · average ${fmtDec(total / daysWorked)} hours per day` : ""}
              </p>
            </div>
            <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {(
                [
                  ["Regular hours", `${fmtHM(regular)} (${fmtDec(regular)})`],
                  [
                    "Overtime hours",
                    thresholdMin === null ? "No overtime threshold" : `${fmtHM(overtime)} (${fmtDec(overtime)})`,
                  ],
                  ...(hasPay
                    ? ([
                        ["Regular pay", money(regPay)],
                        ["Overtime pay", money(otPay)],
                        ["Gross pay", money(regPay + otPay)],
                      ] as [string, string][])
                    : []),
                ] as [string, string][]
              ).map(([k, v]) => (
                <div key={k} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                  <dt className="text-xs text-zinc-600 dark:text-zinc-400">{k}</dt>
                  <dd className="font-mono text-sm">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-lg bg-zinc-50 p-3 font-mono text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
              {results.map((r) => (
                <p key={r.index}>
                  {r.day}: {fmtHM(r.minutes)} = {fmtDec(r.minutes)} h
                  {step > 0 ? ` → rounded ${fmtHM(r.rounded)}` : ""}
                </p>
              ))}
              <p>
                Total: {fmtDec(total)} h
                {thresholdMin !== null
                  ? ` · regular ${fmtDec(regular)} h · overtime ${fmtDec(overtime)} h (after ${fmtDec(thresholdMin)} h)`
                  : ""}
              </p>
              {hasPay && (
                <p>
                  Pay: {fmtDec(regular)} × {money(rateNum)} = {money(regPay)}
                  {overtime > 0
                    ? ` + ${fmtDec(overtime)} × ${money(rateNum)} × ${mult ?? 1.5} = ${money(otPay)}`
                    : ""}{" "}
                  → {money(regPay + otPay)}
                </p>
              )}
            </div>
            <p className="text-xs text-zinc-500">
              Gross pay before taxes and deductions. Overtime rules differ by country, state and contract; the
              40-hour weekly threshold and 1.5× multiplier are common US defaults and can be changed above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
