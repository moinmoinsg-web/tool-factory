"use client";

import { useMemo, useState } from "react";
import { calculateFence, type FenceInput } from "@/lib/fence";

type Key =
  | "length" | "width" | "spacing" | "picketWidth" | "gap" | "railsPerSection"
  | "railLength" | "waste" | "holeDiameter" | "holeDepth" | "postWidth"
  | "bagYield" | "postPrice" | "picketPrice" | "panelPrice" | "railPrice"
  | "gatePrice" | "bagPrice" | "tax";

type Field = {
  key: Key;
  label: string;
  initial: string;
  min: number;
  max: number;
  integer?: boolean;
  optional?: boolean;
  hint?: string;
};

type Layout = "three" | "four" | "custom";
type GateRow = { id: number; run: string; width: string };

const f = (
  key: Key, label: string, initial: string, min: number, max: number,
  extra: Partial<Field> = {},
): Field => ({ key, label, initial, min, max, ...extra });

const rectangle: Field[] = [
  f("length", "Back side of the yard (ft)", "52", 0.1, 2000),
  f("width", "Each side of the yard (ft)", "32", 0.1, 2000),
];
const spacing = f("spacing", "Maximum post spacing, center to center (ft)", "8", 1, 24);
const waste = f("waste", "Waste allowance for panels, pickets and rails (%)", "10", 0, 100);
const wood: Field[] = [
  f("picketWidth", "Actual picket width (in)", "5.5", 1, 24, { hint: "A nominal 1 × 6 picket is usually 5.5 inches wide." }),
  f("gap", "Gap between pickets (in)", "0.25", 0, 12),
  f("railsPerSection", "Horizontal rails per section", "3", 1, 10, { integer: true }),
  f("railLength", "Length of each purchased rail (ft)", "8", 1, 40),
];
const concreteFields: Field[] = [
  f("holeDiameter", "Post hole diameter (in)", "10", 2, 60),
  f("holeDepth", "Hole depth filled with concrete (in)", "30", 1, 120),
  f("postWidth", "Actual width of square post (in)", "3.5", 0, 24, { hint: "A nominal 4 × 4 wood post is usually 3.5 inches. Enter 0 to ignore post displacement." }),
  f("bagYield", "Concrete yield per bag (cu ft)", "0.6", 0.05, 5, { hint: "Check the bag. An 80 lb bag often yields about 0.60 cu ft." }),
];
const price = (key: Key, label: string, initial: string) =>
  f(key, label, initial, 0, 100000, { optional: true });

const postPrice = price("postPrice", "Price per post ($)", "18");
const picketPrice = price("picketPrice", "Price per picket ($)", "3.50");
const panelPrice = price("panelPrice", "Price per prefabricated panel ($)", "110");
const railPrice = price("railPrice", "Price per rail ($)", "12");
const gatePrice = price("gatePrice", "Average price per gate, including hardware ($)", "120");
const bagPrice = price("bagPrice", "Price per bag of concrete ($)", "7");
const taxField = f("tax", "Sales tax (%)", "5", 0, 100, { optional: true });

const allFields = [
  ...rectangle, spacing, waste, ...wood, ...concreteFields,
  postPrice, picketPrice, panelPrice, railPrice, gatePrice, bagPrice, taxField,
];
const defaults = Object.fromEntries(allFields.map((x) => [x.key, x.initial])) as Record<Key, string>;
const defaultGates: GateRow[] = [{ id: 1, run: "1", width: "4" }];

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
function num(n: number, digits = 2) {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}
function plural(n: number, word: string) {
  return `${num(n)} ${word}${n === 1 ? "" : "s"}`;
}

export function FenceCalculatorWidget() {
  const [values, setValues] = useState<Record<Key, string>>(defaults);
  const [layout, setLayout] = useState<Layout>("three");
  const [custom, setCustom] = useState("40, 30, 25");
  const [customConnection, setCustomConnection] = useState<FenceInput["connection"]>("open");
  const [gates, setGates] = useState<GateRow[]>(defaultGates);
  const [infill, setInfill] = useState<FenceInput["infill"]>("pickets");
  const [concrete, setConcrete] = useState(true);

  const prices = [
    postPrice,
    ...(infill === "pickets" ? [picketPrice, railPrice] : [panelPrice]),
    gatePrice,
    ...(concrete ? [bagPrice] : []),
    taxField,
  ];

  const result = useMemo(() => {
    const active = [
      ...(layout === "custom" ? [] : rectangle),
      spacing, waste,
      ...(infill === "pickets" ? wood : []),
      ...(concrete ? concreteFields : []),
      postPrice,
      ...(infill === "pickets" ? [picketPrice, railPrice] : [panelPrice]),
      gatePrice,
      ...(concrete ? [bagPrice] : []),
      taxField,
    ];
    const v = Object.fromEntries(allFields.map((x) => [x.key, Number(x.initial)])) as Record<Key, number>;
    for (const x of active) {
      const raw = values[x.key].trim();
      const n = raw === "" ? (x.optional ? 0 : NaN) : Number(raw);
      if (!Number.isFinite(n) || n < x.min || n > x.max || (x.integer && !Number.isInteger(n))) {
        return { error: `${x.label}: enter ${x.integer ? "a whole number" : "a number"} from ${x.min} to ${x.max.toLocaleString("en-US")}.` } as const;
      }
      v[x.key] = n;
    }

    let runs: number[];
    let connection: FenceInput["connection"];
    if (layout === "custom") {
      const parts = custom.split(/[,;\n]/).map((s) => s.trim()).filter((s) => s !== "");
      runs = parts.map(Number);
      if (runs.length === 0 || runs.length > 30 || runs.some((n) => !Number.isFinite(n) || n < 0.1 || n > 2000)) {
        return { error: "Enter between 1 and 30 fence runs, separated by commas, each from 0.1 to 2,000 ft." } as const;
      }
      connection = customConnection;
    } else {
      runs = layout === "three" ? [v.width, v.length, v.width] : [v.width, v.length, v.width, v.length];
      connection = layout === "three" ? "open" : "closed";
    }
    if (connection === "closed" && runs.length < 3) {
      return { error: "A closed loop needs at least three fence runs." } as const;
    }

    const parsedGates: FenceInput["gates"] = [];
    for (let n = 0; n < gates.length; n++) {
      const g = gates[n];
      const run = Number(g.run);
      const width = g.width.trim() === "" ? NaN : Number(g.width);
      if (!Number.isInteger(run) || run < 0 || run >= runs.length) {
        return { error: `Gate ${n + 1}: choose an existing fence run.` } as const;
      }
      if (!Number.isFinite(width) || width < 0.5 || width > 100) {
        return { error: `Gate ${n + 1}: enter a width from 0.5 to 100 ft.` } as const;
      }
      parsedGates.push({ run, width });
    }
    for (let r = 0; r < runs.length; r++) {
      const used = parsedGates.filter((g) => g.run === r).reduce((s, g) => s + g.width, 0);
      if (used > runs[r] + 1e-9) {
        return { error: `The gates on run ${r + 1} are wider than the run itself (${num(runs[r])} ft).` } as const;
      }
    }
    if (concrete && v.postWidth * Math.SQRT2 > v.holeDiameter + 1e-9) {
      return { error: "Post hole diameter is too small for the diagonal of the square post. Increase the hole diameter." } as const;
    }

    const input: FenceInput = {
      ...v, runs, connection, gates: parsedGates, infill, concrete,
    };
    const d = calculateFence(input);
    if (infill === "pickets") {
      const longest = Math.max(0, ...d.runs.map((r) => r.sectionLength));
      if (longest > v.railLength + 1e-9) {
        return { error: `A fence section is ${num(longest)} ft long, but your rails are ${num(v.railLength)} ft. Use longer rails or reduce the maximum post spacing.` } as const;
      }
    }
    return { data: d, input } as const;
  }, [values, layout, custom, customConnection, gates, infill, concrete]);

  const inputClass =
    "mt-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-2.5 text-base text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "block text-sm font-medium text-zinc-700 dark:text-zinc-300";
  const legendClass = "mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50";
  const buttonClass = "rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900";

  const runLabels =
    layout === "three" ? ["Run 1: first side", "Run 2: back side", "Run 3: second side"] :
    layout === "four" ? ["Run 1: first side", "Run 2: back side", "Run 3: second side", "Run 4: front side"] :
    custom.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean).slice(0, 30).map((s, n) => `Run ${n + 1}: ${s} ft`);

  function renderField(x: Field) {
    return (
      <label key={x.key} className={labelClass}>
        {x.label}
        <input
          type="number"
          min={x.min}
          max={x.max}
          step={x.integer ? 1 : "any"}
          inputMode={x.integer ? "numeric" : "decimal"}
          value={values[x.key]}
          onChange={(e) => setValues((prev) => ({ ...prev, [x.key]: e.target.value }))}
          className={inputClass}
        />
        {x.hint && <span className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">{x.hint}</span>}
      </label>
    );
  }

  function reset() {
    setValues(defaults);
    setLayout("three");
    setCustom("40, 30, 25");
    setCustomConnection("open");
    setGates(defaultGates);
    setInfill("pickets");
    setConcrete(true);
  }

  const d = "data" in result ? result.data : undefined;
  const i = "input" in result ? result.input : undefined;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <fieldset>
        <legend className={legendClass}>Fence layout</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Fence shape
            <select value={layout} onChange={(e) => setLayout(e.target.value as Layout)} className={inputClass}>
              <option value="three">Three sides of a rectangle (attached to a house)</option>
              <option value="four">Four sides of a rectangle (closed)</option>
              <option value="custom">Custom straight runs</option>
            </select>
          </label>
          {layout === "custom" ? (
            <>
              <label className={labelClass}>
                Custom fence runs (ft)
                <input type="text" value={custom} onChange={(e) => setCustom(e.target.value)} className={inputClass} />
                <span className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">Separate lengths with commas, for example 40, 30, 25.</span>
              </label>
              <label className={labelClass}>
                How the custom runs connect
                <select value={customConnection} onChange={(e) => setCustomConnection(e.target.value as FenceInput["connection"])} className={inputClass}>
                  <option value="open">Connected end to end, with two open ends</option>
                  <option value="closed">Closed loop</option>
                  <option value="separate">Separate fences (no shared posts)</option>
                </select>
              </label>
            </>
          ) : rectangle.map(renderField)}
          {renderField(spacing)}
          {renderField(waste)}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Gates</legend>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Enter each gate opening as the center-to-center distance between its posts. Treat a double driveway gate as one opening. Gates on the same run are assumed to sit together at one end of that run.</p>
        <div className="space-y-3">
          {gates.map((g, n) => (
            <div key={g.id} className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <label className={labelClass}>
                {gapsLabel(n)}
                <select value={g.run} onChange={(e) => setGates((prev) => prev.map((x) => x.id === g.id ? { ...x, run: e.target.value } : x))} className={inputClass}>
                  {!runLabels[Number(g.run)] && <option value={g.run}>Choose a run</option>}
                  {runLabels.map((l, idx) => <option key={idx} value={String(idx)}>{l}</option>)}
                </select>
              </label>
              <label className={labelClass}>
                {`Gate ${n + 1} width (ft)`}
                <input type="number" min={0.5} max={100} step="any" inputMode="decimal" value={g.width}
                  onChange={(e) => setGates((prev) => prev.map((x) => x.id === g.id ? { ...x, width: e.target.value } : x))}
                  className={inputClass} />
              </label>
              <button type="button" className={buttonClass} aria-label={`Remove gate ${n + 1}`} onClick={() => setGates((prev) => prev.filter((x) => x.id !== g.id))}>
                Remove
              </button>
            </div>
          ))}
        </div>
        <button type="button" className={`mt-3 ${buttonClass}`} disabled={gates.length >= 20}
          onClick={() => setGates((prev) => [...prev, { id: Math.max(0, ...prev.map((x) => x.id)) + 1, run: "0", width: "4" }])}>
          Add gate
        </button>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={legendClass}>Fence materials</legend>
        <label className={labelClass}>
          Fence construction
          <select value={infill} onChange={(e) => setInfill(e.target.value as FenceInput["infill"])} className={inputClass}>
            <option value="pickets">Build with vertical pickets and horizontal rails</option>
            <option value="panels">Install prefabricated panels</option>
          </select>
        </label>
        {infill === "pickets" && <div className="mt-4 grid gap-4 sm:grid-cols-2">{wood.map(renderField)}</div>}
        <label className="mt-4 flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input type="checkbox" checked={concrete} onChange={(e) => setConcrete(e.target.checked)} className="mt-1" />
          <span>Set posts in concrete</span>
        </label>
        {concrete && <div className="mt-4 grid gap-4 sm:grid-cols-2">{concreteFields.map(renderField)}</div>}
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Material prices</legend>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">The prefilled prices and tax are illustrative. Replace them with local quotes, or leave a price blank to exclude it.</p>
        <div className="grid gap-4 sm:grid-cols-2">{prices.map(renderField)}</div>
      </fieldset>

      <button type="button" onClick={reset} className={`mt-4 ${buttonClass}`}>
        Reset
      </button>

      {"error" in result && <p role="alert" className="mt-6 text-sm text-red-600 dark:text-red-400">{result.error}</p>}

      {d && i && (
        <div aria-live="polite">
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Fence posts", num(d.posts)],
              [i.infill === "pickets" ? "Pickets to buy" : "Panels to buy", num(i.infill === "pickets" ? d.pickets : d.panels)],
              ["Bags of concrete", num(d.bags)],
              ["Estimated material cost", money(d.total)],
            ].map(([label, value]) => (
              <li key={label} className="rounded-lg bg-zinc-100 px-3 py-3 text-center dark:bg-zinc-900">
                <div className="text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{value}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
              </li>
            ))}
          </ul>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm text-zinc-700 dark:text-zinc-300">
              <caption className="mb-2 text-left text-lg font-semibold text-zinc-900 dark:text-zinc-50">Layout by fence run</caption>
              <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-900">
                <tr>
                  {["Run", "Length", "Gates", "Sections", "Section length"].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {d.runs.map((r, n) => (
                  <tr key={n} className="border-b border-zinc-200 dark:border-zinc-800">
                    <th scope="row" className="px-3 py-2 text-left font-normal">{n + 1}</th>
                    <td className="px-3 py-2">{num(r.length)} ft</td>
                    <td className="px-3 py-2">{r.gateCount ? `${r.gateCount} (${num(r.gateLength)} ft)` : "None"}</td>
                    <td className="px-3 py-2">{num(r.sections)}</td>
                    <td className="px-3 py-2">{r.sections ? `${num(r.sectionLength)} ft` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm text-zinc-700 dark:text-zinc-300">
              <caption className="mb-2 text-left text-lg font-semibold text-zinc-900 dark:text-zinc-50">Materials and cost breakdown</caption>
              <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-900">
                <tr>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Item</th>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Quantity</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Cost</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["Posts", plural(d.posts, "post"), d.postCost],
                    ...(i.infill === "pickets"
                      ? [
                          ["Pickets", `${d.pickets} (${d.basePickets} before waste)`, d.infillCost],
                          ["Rails", `${d.rails} × ${num(i.railLength)} ft (${d.baseRails} before waste)`, d.railCost],
                        ]
                      : [["Panels", `${d.panels} (${d.sections} before waste)`, d.infillCost]]),
                    ["Gates", plural(d.gateCount, "gate"), d.gateCost],
                    ...(i.concrete
                      ? [["Concrete", `${plural(d.bags, "bag")} (${num(d.concreteVolume)} cu ft)`, d.concreteCost]]
                      : []),
                  ] as [string, string, number][]
                ).map(([label, quantity, cost]) => (
                  <tr key={label} className="border-b border-zinc-200 dark:border-zinc-800">
                    <th scope="row" className="px-3 py-2 text-left font-normal">{label}</th>
                    <td className="px-3 py-2">{quantity}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{money(cost)}</td>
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
            <li>Total boundary: {num(d.totalLength)} ft, including {num(d.gateLength)} ft of gates and {num(d.fenceLength)} ft of fencing in {plural(d.sections, "section")}. Material cost: {money(d.total / d.totalLength)} per linear ft.</li>
            <li>The post count includes end, corner and gate posts. Shared posts are counted once unless you selected separate fences.</li>
            {i.infill === "panels" && <li>Each section uses one full panel. Check the manufacturer&apos;s installation spacing; shorter sections may need cut panels or different panel sizes.</li>}
            {i.concrete && <li>Concrete: {num(d.concretePerPost)} cu ft per post after subtracting the buried post. Gravel below or above the concrete is not included.</li>}
            <li>This is a shopping estimate for straight runs. Fasteners, post caps, stain, removal of an old fence, delivery and labor are not included.</li>
          </ul>
        </div>
      )}
    </div>
  );
}

function gapsLabel(n: number) {
  return `Gate ${n + 1} location`;
}
