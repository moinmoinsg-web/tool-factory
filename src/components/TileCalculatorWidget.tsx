"use client";

import { useMemo, useState } from "react";
import { calculateTile, type TileInput } from "@/lib/tile";

type Key =
  | "excluded" | "tileLength" | "tileWidth" | "tilesPerBox" | "waste"
  | "groutCoverage" | "mortarCoverage" | "boxPrice" | "groutPrice"
  | "mortarPrice" | "tax";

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

type AreaRow = { id: number; length: string; width: string };

const f = (
  key: Key, label: string, initial: string, min: number, max: number,
  extra: Partial<Field> = {},
): Field => ({ key, label, initial, min, max, ...extra });

const excluded = f("excluded", "Area not being tiled (sq ft)", "10", 0, 1000000, {
  optional: true,
  hint: "Subtract cabinets, islands, windows or other surfaces you will not tile.",
});
const tileFields: Field[] = [
  f("tileLength", "Tile length (in)", "24", 0.25, 240),
  f("tileWidth", "Tile width (in)", "12", 0.25, 240, {
    hint: "For mosaic sheets, you can enter the size of one full sheet and the number of sheets per box.",
  }),
  f("tilesPerBox", "Tiles or mosaic sheets per box", "8", 1, 10000, { integer: true }),
];
const waste = f("waste", "Waste allowance (%)", "10", 0, 100, {
  hint: "Edit this value to suit your layout. It applies to tile, grout and mortar.",
});
const groutCoverage = f("groutCoverage", "Grout coverage per bag or unit (sq ft)", "100", 0.1, 100000, {
  hint: "Use the coverage chart for your tile size, tile thickness and grout joint width.",
});
const mortarCoverage = f("mortarCoverage", "Mortar coverage per bag or unit (sq ft)", "50", 0.1, 100000, {
  hint: "Check the product label for the trowel size and tile you are using.",
});
const boxPrice = f("boxPrice", "Price per box of tile ($)", "48", 0, 100000, { optional: true });
const groutPrice = f("groutPrice", "Price per bag or unit of grout ($)", "18", 0, 100000, { optional: true });
const mortarPrice = f("mortarPrice", "Price per bag or unit of mortar ($)", "22", 0, 100000, { optional: true });
const taxField = f("tax", "Sales tax (%)", "5", 0, 100, { optional: true });

const allFields = [
  excluded, ...tileFields, waste, groutCoverage, mortarCoverage,
  boxPrice, groutPrice, mortarPrice, taxField,
];
const defaults = Object.fromEntries(allFields.map((x) => [x.key, x.initial])) as Record<Key, string>;
const defaultAreas: AreaRow[] = [
  { id: 1, length: "12", width: "10" },
  { id: 2, length: "8", width: "5" },
];

const patterns = {
  straight: { label: "Straight grid", waste: "10" },
  offset: { label: "Offset (running bond)", waste: "10" },
  diagonal: { label: "Diagonal", waste: "15" },
  herringbone: { label: "Herringbone", waste: "20" },
};
type Pattern = keyof typeof patterns;

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
function num(n: number, digits = 2) {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}

export function TileCalculatorWidget() {
  const [values, setValues] = useState<Record<Key, string>>(defaults);
  const [areas, setAreas] = useState<AreaRow[]>(defaultAreas);
  const [pattern, setPattern] = useState<Pattern>("straight");
  const [purchase, setPurchase] = useState<TileInput["purchase"]>("boxes");
  const [grout, setGrout] = useState(true);
  const [mortar, setMortar] = useState(true);

  const prices = [
    boxPrice,
    ...(grout ? [groutPrice] : []),
    ...(mortar ? [mortarPrice] : []),
    taxField,
  ];

  const result = useMemo(() => {
    const active = [
      excluded, ...tileFields, waste,
      ...(grout ? [groutCoverage, groutPrice] : []),
      ...(mortar ? [mortarCoverage, mortarPrice] : []),
      boxPrice, taxField,
    ];
    const v = Object.fromEntries(allFields.map((x) => [x.key, Number(x.initial)])) as Record<Key, number>;
    for (const x of active) {
      const raw = values[x.key].trim();
      const n = raw === "" ? (x.optional ? 0 : NaN) : Number(raw);
      if (!Number.isFinite(n) || n < x.min || n > x.max || (x.integer && !Number.isInteger(n))) {
        return {
          error: `${x.label}: enter ${x.integer ? "a whole number" : "a number"} from ${x.min} to ${x.max.toLocaleString("en-US")}.`,
        } as const;
      }
      v[x.key] = n;
    }

    const parsedAreas: TileInput["areas"] = [];
    for (let n = 0; n < areas.length; n++) {
      const a = areas[n];
      const length = a.length.trim() === "" ? NaN : Number(a.length);
      const width = a.width.trim() === "" ? NaN : Number(a.width);
      if (![length, width].every((x) => Number.isFinite(x) && x >= 0.1 && x <= 2000)) {
        return { error: `Surface ${n + 1}: enter length and width from 0.1 to 2,000 ft.` } as const;
      }
      parsedAreas.push({ length, width });
    }
    const gross = parsedAreas.reduce((sum, a) => sum + a.length * a.width, 0);
    if (v.excluded >= gross) {
      return { error: "The area not being tiled must be smaller than the total measured area." } as const;
    }
    const input: TileInput = { ...v, areas: parsedAreas, purchase, grout, mortar };
    return { data: calculateTile(input) } as const;
  }, [values, areas, purchase, grout, mortar]);

  const inputClass =
    "mt-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-2.5 text-base text-zinc-900 outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "block text-sm font-medium text-zinc-700 dark:text-zinc-300";
  const legendClass = "mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50";
  const buttonClass =
    "rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900";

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
    setAreas(defaultAreas);
    setPattern("straight");
    setPurchase("boxes");
    setGrout(true);
    setMortar(true);
  }

  const d = "data" in result ? result.data : undefined;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <fieldset>
        <legend className={legendClass}>Surfaces to tile</legend>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
          Split L-shaped rooms into rectangles and add each one as a separate surface. For a wall, enter its width and height. Do not count overlapping surfaces twice.
        </p>
        <div className="space-y-3">
          {areas.map((a, n) => (
            <div key={a.id} className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
              {(["length", "width"] as const).map((dim) => (
                <label key={dim} className={labelClass}>
                  {`Surface ${n + 1} ${dim} (ft)`}
                  <input
                    type="number" min={0.1} max={2000} step="any" inputMode="decimal"
                    value={a[dim]}
                    onChange={(e) => setAreas((prev) => prev.map((x) => x.id === a.id ? { ...x, [dim]: e.target.value } : x))}
                    className={inputClass}
                  />
                </label>
              ))}
              <button
                type="button" className={buttonClass} disabled={areas.length === 1}
                aria-label={`Remove surface ${n + 1}`}
                onClick={() => setAreas((prev) => prev.filter((x) => x.id !== a.id))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button" className={`mt-3 ${buttonClass}`} disabled={areas.length >= 20}
          onClick={() => setAreas((prev) => [...prev, { id: Math.max(0, ...prev.map((x) => x.id)) + 1, length: "", width: "" }])}
        >
          Add surface
        </button>
        <div className="mt-4">{renderField(excluded)}</div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={legendClass}>Tile and layout</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {tileFields.map(renderField)}
          <label className={labelClass}>
            Tile pattern
            <select
              value={pattern}
              onChange={(e) => {
                const next = e.target.value as Pattern;
                setPattern(next);
                setValues((prev) => ({ ...prev, waste: patterns[next].waste }));
              }}
              className={inputClass}
            >
              {(Object.keys(patterns) as Pattern[]).map((k) => (
                <option key={k} value={k}>{patterns[k].label}</option>
              ))}
            </select>
            <span className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">
              Changing the pattern resets the waste allowance to a suggested starting value.
            </span>
          </label>
          {renderField(waste)}
          <label className={labelClass}>
            How the tile is sold
            <select value={purchase} onChange={(e) => setPurchase(e.target.value as TileInput["purchase"])} className={inputClass}>
              <option value="boxes">Full boxes only</option>
              <option value="loose">Individual tiles or sheets</option>
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={legendClass}>Grout and mortar</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-3 flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input type="checkbox" checked={grout} onChange={(e) => setGrout(e.target.checked)} className="mt-1" />
              <span>Include grout</span>
            </label>
            {grout && renderField(groutCoverage)}
          </div>
          <div>
            <label className="mb-3 flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input type="checkbox" checked={mortar} onChange={(e) => setMortar(e.target.checked)} className="mt-1" />
              <span>Include mortar</span>
            </label>
            {mortar && renderField(mortarCoverage)}
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Material prices</legend>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
          The prefilled prices, coverage rates and tax are illustrative. Replace them with package information and local quotes, or leave a price blank to exclude it. Individual tiles are priced by dividing the box price by the number of tiles in a box.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">{prices.map(renderField)}</div>
      </fieldset>

      <button type="button" onClick={reset} className={`mt-4 ${buttonClass}`}>Reset</button>

      {"error" in result && <p role="alert" className="mt-6 text-sm text-red-600 dark:text-red-400">{result.error}</p>}

      {d && (
        <div aria-live="polite">
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Area to tile", `${num(d.net)} sq ft`],
              [purchase === "boxes" ? "Boxes of tile" : "Tiles to buy", num(purchase === "boxes" ? d.boxes : d.purchasedTiles)],
              ["Grout bags or units", num(d.groutBags)],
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
              <caption className="mb-2 text-left text-lg font-semibold text-zinc-900 dark:text-zinc-50">Measured surfaces</caption>
              <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-900">
                <tr>
                  {["Surface", "Dimensions", "Area"].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {d.areas.map((a, n) => (
                  <tr key={n} className="border-b border-zinc-200 dark:border-zinc-800">
                    <th scope="row" className="px-3 py-2 text-left font-normal">{n + 1}</th>
                    <td className="px-3 py-2">{num(a.length)} ft × {num(a.width)} ft</td>
                    <td className="px-3 py-2">{num(a.area)} sq ft</td>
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
                    [
                      "Tile",
                      purchase === "boxes"
                        ? `${num(d.boxes)} ${d.boxes === 1 ? "box" : "boxes"} (${num(d.purchasedTiles)} tiles)`
                        : `${num(d.purchasedTiles)} individual tiles`,
                      d.tileCost,
                    ],
                    ...(grout ? [["Grout", `${num(d.groutBags)} bags or units`, d.groutCost]] : []),
                    ...(mortar ? [["Mortar", `${num(d.mortarBags)} bags or units`, d.mortarCost]] : []),
                  ] as [string, string, number][]
                ).map(([label, quantity, cost]) => (
                  <tr key={label} className="border-b border-zinc-200 dark:border-zinc-800">
                    <th scope="row" className="px-3 py-2 text-left font-normal">{label}</th>
                    <td className="px-3 py-2">{quantity}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{money(cost)}</td>
                  </tr>
                ))}
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="row" colSpan={2} className="px-3 py-2 text-left font-medium">Subtotal</th>
                  <td className="px-3 py-2 text-right tabular-nums">{money(d.subtotal)}</td>
                </tr>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="row" colSpan={2} className="px-3 py-2 text-left font-medium">Sales tax</th>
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
            <li>Measured area: {num(d.gross)} sq ft. Area to tile after deductions: {num(d.net)} sq ft ({num(d.net * 0.09290304)} m²).</li>
            <li>Each tile or sheet covers {num(d.tileArea, 3)} sq ft. Estimated need: {num(d.baseTiles)} tiles before waste and {num(d.tilesNeeded)} after waste.</li>
            <li>Your purchase covers {num(d.purchasedArea)} sq ft, which is {num(d.purchasedTiles - d.baseTiles)} tiles more than the base estimate, including the waste allowance.</li>
            {(grout || mortar) && <li>Grout and mortar quantities are based on {num(d.supplyArea)} sq ft, including the waste allowance.</li>}
            <li>Material cost: {money(d.total / d.net)} per sq ft of tiled area. Backer board, waterproofing, trim, spacers, sealer, preparation, delivery and labor are not included.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
