"use client";

import { useMemo, useState } from "react";
import { calculateDeck, type DeckInput } from "@/lib/deck";

type NumericKey = Exclude<keyof DeckInput, "railing" | "reuse">;

type Field = {
  key: NumericKey;
  label: string;
  initial: string;
  min: number;
  max: number;
  integer?: boolean;
  optional?: boolean;
  hint?: string;
};

const dimensions: Field[] = [
  { key: "length", label: "Deck length, along the deck boards (ft)", initial: "16", min: 0.1, max: 500 },
  { key: "width", label: "Deck width, across the rows of boards (ft)", initial: "12", min: 0.1, max: 500 },
  { key: "boardWidth", label: "Actual deck board width (in)", initial: "5.5", min: 1, max: 24, hint: "A nominal 6-inch wood board is usually 5.5 inches wide." },
  { key: "gap", label: "Gap between deck boards (in)", initial: "0.25", min: 0, max: 2 },
  { key: "boardLength", label: "Length of each purchased deck board (ft)", initial: "16", min: 1, max: 40 },
  { key: "waste", label: "Waste allowance for decking and screws (%)", initial: "10", min: 0, max: 100 },
];

const framing: Field[] = [
  { key: "joistSpacing", label: "Maximum joist spacing, center to center (in)", initial: "16", min: 4, max: 48 },
  { key: "screwsPerPoint", label: "Screws per board at each joist", initial: "2", min: 0, max: 10, integer: true },
  { key: "screwsPerBox", label: "Screws per box", initial: "350", min: 1, max: 100000, integer: true },
  { key: "railingSection", label: "Maximum length of a railing section (ft)", initial: "8", min: 1, max: 40 },
];

const prices: Field[] = [
  { key: "boardPrice", label: "Price per deck board ($)", initial: "40", min: 0, max: 100000, optional: true },
  { key: "joistPrice", label: "Price per joist ($)", initial: "25", min: 0, max: 100000, optional: true },
  { key: "screwBoxPrice", label: "Price per box of screws ($)", initial: "35", min: 0, max: 100000, optional: true },
  { key: "railingPrice", label: "Price per railing section, including posts ($)", initial: "150", min: 0, max: 100000, optional: true },
  { key: "tax", label: "Sales tax (%)", initial: "5", min: 0, max: 100, optional: true },
];

const allFields = [...dimensions, ...framing, ...prices];
const defaults = Object.fromEntries(allFields.map((f) => [f.key, f.initial])) as Record<NumericKey, string>;

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
function num(n: number, digits = 2) {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}

export function DeckCalculatorWidget() {
  const [values, setValues] = useState<Record<NumericKey, string>>(defaults);
  const [railing, setRailing] = useState<DeckInput["railing"]>("three");
  const [reuse, setReuse] = useState(false);

  const result = useMemo(() => {
    const input: Record<string, number | string | boolean> = { railing, reuse };
    for (const f of allFields) {
      const raw = values[f.key].trim();
      const v = raw === "" ? (f.optional ? 0 : NaN) : Number(raw);
      if (!Number.isFinite(v) || v < f.min || v > f.max || (f.integer && !Number.isInteger(v))) {
        return { error: `${f.label}: enter ${f.integer ? "a whole number" : "a number"} from ${f.min} to ${f.max.toLocaleString("en-US")}.` } as const;
      }
      input[f.key] = v;
    }
    const i = input as unknown as DeckInput;
    return { data: calculateDeck(i), input: i } as const;
  }, [values, railing, reuse]);

  const inputClass =
    "mt-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-2.5 text-base text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "block text-sm font-medium text-zinc-700 dark:text-zinc-300";

  function renderField(f: Field) {
    return (
      <label key={f.key} className={labelClass}>
        {f.label}
        <input
          type="number"
          min={f.min}
          max={f.max}
          step={f.integer ? 1 : "any"}
          inputMode={f.integer ? "numeric" : "decimal"}
          value={values[f.key]}
          onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
          className={inputClass}
        />
        {f.hint && <span className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">{f.hint}</span>}
      </label>
    );
  }

  function reset() {
    setValues(defaults);
    setRailing("three");
    setReuse(false);
  }

  const d = "data" in result ? result.data : undefined;
  const i = "input" in result ? result.input : undefined;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <fieldset>
        <legend className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Deck and deck boards</legend>
        <div className="grid gap-4 sm:grid-cols-2">{dimensions.map(renderField)}</div>
        <label className="mt-4 flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input type="checkbox" checked={reuse} onChange={(e) => setReuse(e.target.checked)} className="mt-1" />
          <span>Estimate by total linear length, assuming offcuts can be reused in other rows</span>
        </label>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Joists, fasteners and railing</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {framing.map(renderField)}
          <label className={labelClass}>
            Railing layout
            <select value={railing} onChange={(e) => setRailing(e.target.value as DeckInput["railing"])} className={inputClass}>
              <option value="three">Three sides (attached to a house)</option>
              <option value="four">All four sides (freestanding)</option>
              <option value="none">No railing</option>
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Material prices</legend>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">The prefilled prices and tax are illustrative. Replace them with local quotes, or leave a price blank to exclude it.</p>
        <div className="grid gap-4 sm:grid-cols-2">{prices.map(renderField)}</div>
      </fieldset>

      <button type="button" onClick={reset} className="mt-4 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900">
        Reset
      </button>

      {"error" in result && <p role="alert" className="mt-6 text-sm text-red-600 dark:text-red-400">{result.error}</p>}

      {d && i && (
        <div aria-live="polite">
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Deck boards to buy", num(d.boards)],
              ["Joists", num(d.joists)],
              ["Boxes of screws", num(d.screwBoxes)],
              ["Estimated material cost", money(d.total)],
            ].map(([label, value]) => (
              <li key={label} className="rounded-lg bg-zinc-100 px-3 py-3 text-center dark:bg-zinc-900">
                <div className="text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{value}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
              </li>
            ))}
          </ul>

          <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Deck materials breakdown">
            <table className="w-full text-sm text-zinc-700 dark:text-zinc-300">
              <caption className="mb-2 text-left text-lg font-semibold text-zinc-900 dark:text-zinc-50">Materials and cost breakdown</caption>
              <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
                <tr>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Item</th>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Quantity</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Cost</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Deck boards", `${d.boards} × ${num(i.boardLength)} ft (${d.baseBoards} before waste)`, d.boardCost],
                  ["Joists", `${d.joists} × ${num(i.width)} ft`, d.joistCost],
                  ["Screws", `${d.screws} screws, ${d.screwBoxes} box${d.screwBoxes === 1 ? "" : "es"}`, d.screwCost],
                  ["Railing", `${d.railingSections} sections, ${num(d.railingLength)} ft`, d.railingCost],
                ].map(([label, quantity, cost]) => (
                  <tr key={String(label)} className="border-b border-zinc-200 dark:border-zinc-800">
                    <th scope="row" className="px-3 py-2 text-left font-normal">{label}</th>
                    <td className="px-3 py-2">{quantity}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{money(Number(cost))}</td>
                  </tr>
                ))}
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="row" colSpan={2} className="px-3 py-2 text-left font-normal">Subtotal</th>
                  <td className="px-3 py-2 text-right tabular-nums">{money(d.subtotal)}</td>
                </tr>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="row" colSpan={2} className="px-3 py-2 text-left font-normal">Sales tax</th>
                  <td className="px-3 py-2 text-right tabular-nums">{money(d.tax)}</td>
                </tr>
                <tr>
                  <th scope="row" colSpan={2} className="px-3 py-2 text-left font-semibold">Total</th>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums">{money(d.total)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            <li>Deck area: {num(d.area)} sq ft. Material cost: {money(d.total / d.area)} per sq ft.</li>
            <li>{d.rows} rows of decking, with {d.piecesPerRow} {d.piecesPerRow === 1 ? "piece" : "pieces"} per row at minimum. The last row covers {num(d.lastRowWidth)} inches{d.lastRowWidth < i.boardWidth - 1e-6 ? ", so that row needs boards ripped to a narrower width" : ""}.</li>
            <li>Joists are spaced evenly at {num(d.actualJoistSpacing)} inches on center and run perpendicular to the deck boards.</li>
            <li>Railing posts: {d.railingPosts}, with shared corner posts. Railings are counted separately for each side.</li>
            {d.piecesPerRow > 1 && <li>Some rows need joints. Support both board ends at each joint; extra joists or blocking for this are not included.</li>}
            {i.reuse && <li>The linear-length estimate is a minimum. A practical cutting plan may require additional boards.</li>}
            <li>This is a straight-layout shopping estimate, not a structural design. Beams, footings, rim joists, stairs, fascia and labor are not included.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
