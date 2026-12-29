"use client";

import { useMemo, useState } from "react";
import {
  annualSummary,
  calculateAmortization,
  formatCents,
  type AmortizationSchedule,
} from "@/lib/amortization";

function duration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y) parts.push(y + (y === 1 ? " year" : " years"));
  if (m || !y) parts.push(m + (m === 1 ? " month" : " months"));
  return parts.join(" ");
}

function parseNumber(value: string, optional = false): number {
  if (value.trim() === "") return optional ? 0 : NaN;
  return Number(value);
}

export function AmortizationCalculatorWidget() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("3");
  const [months, setMonths] = useState("0");
  const [extra, setExtra] = useState("0");
  const [firstPayment, setFirstPayment] = useState("");
  const [view, setView] = useState<"annual" | "monthly">("annual");
  const [filterYear, setFilterYear] = useState(0);

  const result = useMemo((): { base: AmortizationSchedule; plan: AmortizationSchedule; error?: never } | { error: string; base?: never; plan?: never } => {
    const a = parseNumber(amount);
    const r = parseNumber(rate);
    const y = parseNumber(years, true);
    const m = parseNumber(months, true);
    const e = parseNumber(extra, true);
    if (!Number.isFinite(a) || a < 0.01 || a > 1_000_000_000)
      return { error: "Enter a loan amount between $0.01 and $1,000,000,000." };
    if (!Number.isFinite(r) || r < 0 || r > 100)
      return { error: "Enter an annual interest rate between 0% and 100%." };
    if (!Number.isInteger(y) || y < 0 || !Number.isInteger(m) || m < 0 || m > 11)
      return { error: "Enter the term as whole years and 0 to 11 additional whole months." };
    const n = y * 12 + m;
    if (n < 1 || n > 600)
      return { error: "Enter a loan term between 1 month and 50 years." };
    if (!Number.isFinite(e) || e < 0 || e > 1_000_000_000)
      return { error: "Enter an extra monthly payment of zero or more, up to $1,000,000,000." };
    if (firstPayment) {
      const match = /^(\d{4})-(\d{2})$/.exec(firstPayment);
      if (!match || Number(match[1]) < 1900 || Number(match[1]) > 9999)
        return { error: "Enter a first payment month between the years 1900 and 9999." };
    }
    return {
      base: calculateAmortization(a, r, n, 0, firstPayment),
      plan: calculateAmortization(a, r, n, e, firstPayment),
    };
  }, [amount, rate, years, months, extra, firstPayment]);

  const inputClass =
    "mt-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-2.5 text-base text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "block text-sm font-medium text-zinc-700 dark:text-zinc-300";
  const buttonClass = "rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900";
  const th = "px-3 py-2 text-right font-medium whitespace-nowrap";
  const td = "px-3 py-2 text-right tabular-nums whitespace-nowrap";

  const plan = result.plan;
  const base = result.base;
  const annual = plan ? annualSummary(plan.rows) : [];
  const activeYear = filterYear <= annual.length ? filterYear : 0;
  const monthly = plan
    ? plan.rows.filter((row) => activeYear === 0 || Math.ceil(row.month / 12) === activeYear)
    : [];
  const hasExtra = !!plan && plan.totalExtra > 0;
  const savedInterest = plan && base ? base.totalInterest - plan.totalInterest : 0;
  const savedMonths = plan && base ? base.rows.length - plan.rows.length : 0;

  function downloadCsv() {
    if (!plan) return;
    const money = (c: number) => (c / 100).toFixed(2);
    const lines = [
      ["Payment number", "Month", "Opening balance", "Scheduled payment", "Extra payment", "Total payment", "Interest", "Principal", "Remaining balance"].join(","),
      ...plan.rows.map((row) =>
        [row.month, row.date, money(row.opening), money(row.scheduled), money(row.extra), money(row.payment), money(row.interest), money(row.principal), money(row.balance)].join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n") + "\n"], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "amortization-schedule.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function reset() {
    setAmount("10000");
    setRate("6");
    setYears("3");
    setMonths("0");
    setExtra("0");
    setFirstPayment("");
    setView("annual");
    setFilterYear(0);
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Loan amount ($)
          <input type="number" min="0.01" max="1000000000" step="0.01" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputClass} />
        </label>
        <label className={labelClass}>
          Annual interest rate (%)
          <input type="number" min="0" max="100" step="any" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} className={inputClass} />
        </label>
        <fieldset>
          <legend className={labelClass}>Loan term</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className={labelClass}>
              Years
              <input type="number" min="0" max="50" step="1" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} className={inputClass} />
            </label>
            <label className={labelClass}>
              Additional months
              <input type="number" min="0" max="11" step="1" inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} className={inputClass} />
            </label>
          </div>
        </fieldset>
        <label className={labelClass}>
          Extra monthly payment ($)
          <input type="number" min="0" max="1000000000" step="0.01" inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} className={inputClass} />
        </label>
        <label className={labelClass}>
          First payment month (optional)
          <input type="month" min="1900-01" max="9999-12" value={firstPayment} onChange={(e) => setFirstPayment(e.target.value)} className={inputClass} />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={reset}>Reset</button>
      </div>

      {result.error && <p role="alert" className="mt-6 text-sm text-red-600 dark:text-red-400">{result.error}</p>}

      {plan && base && (
        <>
          <ul aria-live="polite" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Regular monthly payment", formatCents(plan.monthlyPayment)],
              ["Total paid", formatCents(plan.totalPaid)],
              ["Total interest", formatCents(plan.totalInterest)],
              ["Payoff time", duration(plan.rows.length)],
            ].map(([label, value]) => (
              <li key={label} className="rounded-lg bg-zinc-100 px-3 py-3 text-center dark:bg-zinc-900">
                <div className="text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{value}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <p>
              Final payment: {formatCents(plan.rows[plan.rows.length - 1].payment)}
              {plan.rows[plan.rows.length - 1].date ? " (" + plan.rows[plan.rows.length - 1].date + ")" : ""}.
              {" "}Of all payments, {((plan.totalInterest / plan.totalPaid) * 100).toFixed(1)}% is interest.
            </p>
            {hasExtra ? (
              <p className="font-medium text-emerald-700 dark:text-emerald-400">
                Extra payments save {formatCents(savedInterest)} in interest and shorten the loan by {duration(savedMonths)}, compared with {formatCents(base.totalInterest)} in interest over {duration(base.rows.length)}.
              </p>
            ) : (
              <p>Add an extra monthly payment to see how much interest and time you could save.</p>
            )}
            <p>Amounts shown as USD; the same figures apply to any currency with two decimal places. Taxes, insurance and fees are not included.</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Amortization schedule</h2>
            <div className="flex flex-wrap gap-2">
              {(["annual", "monthly"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={buttonClass + (view === v ? " bg-zinc-200 dark:bg-zinc-800" : "")}
                >
                  {v === "annual" ? "Annual" : "Monthly"}
                </button>
              ))}
              <button type="button" className={buttonClass} onClick={downloadCsv}>Download CSV</button>
            </div>
          </div>

          {view === "monthly" && (
            <label className={labelClass + " mt-4 max-w-xs"}>
              Show payments for
              <select value={activeYear} onChange={(e) => setFilterYear(Number(e.target.value))} className={inputClass}>
                <option value={0}>All months</option>
                {annual.map((a) => <option key={a.year} value={a.year}>Loan year {a.year}</option>)}
              </select>
            </label>
          )}

          <div className="mt-4 max-h-[32rem] overflow-auto rounded-lg border border-zinc-200 dark:border-zinc-800" tabIndex={0} role="region" aria-label="Amortization schedule table">
            <table className="w-full text-sm text-zinc-700 dark:text-zinc-300">
              <caption className="sr-only">{view === "annual" ? "Annual" : "Monthly"} loan amortization schedule</caption>
              <thead className="sticky top-0 bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
                <tr>
                  <th scope="col" className="px-3 py-2 text-left font-medium whitespace-nowrap">{view === "annual" ? "Loan year" : "Payment"}</th>
                  <th scope="col" className={th}>Opening balance</th>
                  <th scope="col" className={th}>Total paid</th>
                  <th scope="col" className={th}>Interest</th>
                  <th scope="col" className={th}>Principal</th>
                  <th scope="col" className={th}>Remaining balance</th>
                </tr>
              </thead>
              <tbody>
                {view === "annual"
                  ? annual.map((a) => (
                      <tr key={a.year} className="border-t border-zinc-200 dark:border-zinc-800">
                        <th scope="row" className="px-3 py-2 text-left font-normal whitespace-nowrap">Year {a.year}</th>
                        <td className={td}>{formatCents(a.opening)}</td>
                        <td className={td}>{formatCents(a.payment)}</td>
                        <td className={td}>{formatCents(a.interest)}</td>
                        <td className={td}>{formatCents(a.principal)}</td>
                        <td className={td}>{formatCents(a.balance)}</td>
                      </tr>
                    ))
                  : monthly.map((row) => (
                      <tr key={row.month} className="border-t border-zinc-200 dark:border-zinc-800">
                        <th scope="row" className="px-3 py-2 text-left font-normal whitespace-nowrap">
                          {row.month}{row.date ? " · " + row.date : ""}
                        </th>
                        <td className={td}>{formatCents(row.opening)}</td>
                        <td className={td}>{formatCents(row.payment)}</td>
                        <td className={td}>{formatCents(row.interest)}</td>
                        <td className={td}>{formatCents(row.principal)}</td>
                        <td className={td}>{formatCents(row.balance)}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
