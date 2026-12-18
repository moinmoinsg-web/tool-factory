"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

type Mode = "walls" | "area";
type LenUnit = "ft" | "in" | "m";

const LEN_UNITS: { id: LenUnit; label: string; toFeet: number }[] = [
  { id: "ft", label: "Feet (ft)", toFeet: 1 },
  { id: "in", label: "Inches (in)", toFeet: 1 / 12 },
  { id: "m", label: "Meters (m)", toFeet: 1 / 0.3048 },
];

const COVERAGE_PRESETS: { label: string; value: string }[] = [
  { label: "2 squares (200)", value: "200" },
  { label: "1 square (100)", value: "100" },
];

type Wall = { length: string; height: string; count: string };

function fmt(n: number, dp = 4): string {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return parseFloat(n.toFixed(dp)).toLocaleString("en-US", { maximumFractionDigits: dp });
}

function money(n: number): string {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Parses a number; "" → null; invalid → NaN. */
function num(v: string): number | null {
  if (v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

/** Blank counts as 0. */
function opt(v: string): number {
  const n = num(v);
  return n === null ? 0 : n;
}

export function SidingCalculatorWidget() {
  const [mode, setMode] = useState<Mode>("walls");
  const [unit, setUnit] = useState<LenUnit>("ft");
  const [walls, setWalls] = useState<Wall[]>([
    { length: "40", height: "9", count: "2" },
    { length: "30", height: "9", count: "2" },
    { length: "", height: "", count: "1" },
    { length: "", height: "", count: "1" },
  ]);
  const [gables, setGables] = useState("2");
  const [gableWidth, setGableWidth] = useState("30");
  const [gableHeight, setGableHeight] = useState("6");
  const [winCount, setWinCount] = useState("8");
  const [winW, setWinW] = useState("3");
  const [winH, setWinH] = useState("4");
  const [doorCount, setDoorCount] = useState("2");
  const [doorW, setDoorW] = useState("3");
  const [doorH, setDoorH] = useState("7");
  const [knownArea, setKnownArea] = useState("1500");
  const [waste, setWaste] = useState("10");
  const [coverage, setCoverage] = useState("200");
  const [price, setPrice] = useState("");

  const toFeet = LEN_UNITS.find((x) => x.id === unit)!.toFeet;

  const updateWall = (i: number, key: keyof Wall, v: string) =>
    setWalls((prev) => prev.map((w, j) => (j === i ? { ...w, [key]: v } : w)));

  let error: string | null = null;
  let wallArea = 0;
  let gableArea = 0;
  let windowArea = 0;
  let doorArea = 0;
  const working: string[] = [];

  const bad = (v: number) => Number.isNaN(v) || v < 0;

  if (mode === "walls") {
    walls.forEach((w, i) => {
      if (error) return;
      if (w.length.trim() === "" && w.height.trim() === "") return;
      const l = num(w.length);
      const h = num(w.height);
      const c = w.count.trim() === "" ? 1 : num(w.count);
      if (l === null || h === null) {
        error = `Wall ${i + 1}: enter both the length and the height.`;
        return;
      }
      if (bad(l) || bad(h) || c === null || bad(c) || l === 0 || h === 0) {
        error = `Wall ${i + 1}: enter valid measurements greater than 0.`;
        return;
      }
      const lf = l * toFeet;
      const hf = h * toFeet;
      const a = lf * hf * c;
      wallArea += a;
      working.push(
        `Wall ${i + 1}: ${fmt(lf)} ft × ${fmt(hf)} ft${c !== 1 ? ` × ${fmt(c)}` : ""} = ${fmt(a, 2)} sq ft`,
      );
    });
    if (!error && wallArea <= 0) error = "Enter the length and height of at least one wall.";

    const g = opt(gables);
    const gw = opt(gableWidth);
    const gh = opt(gableHeight);
    if (!error && (bad(g) || bad(gw) || bad(gh))) error = "Gable measurements must be valid numbers of 0 or more.";
    if (!error && g > 0 && gw > 0 && gh > 0) {
      const gwf = gw * toFeet;
      const ghf = gh * toFeet;
      gableArea = (gwf * ghf * g) / 2;
      working.push(
        `Gables: ${fmt(g)} × (${fmt(gwf)} ft × ${fmt(ghf)} ft ÷ 2) = ${fmt(gableArea, 2)} sq ft`,
      );
    }

    const wc = opt(winCount);
    const ww = opt(winW);
    const wh = opt(winH);
    const dc = opt(doorCount);
    const dw = opt(doorW);
    const dh = opt(doorH);
    if (!error && [wc, ww, wh, dc, dw, dh].some(bad)) error = "Window and door sizes must be valid numbers of 0 or more.";
    if (!error) {
      windowArea = wc * ww * toFeet * wh * toFeet;
      doorArea = dc * dw * toFeet * dh * toFeet;
      if (windowArea > 0) working.push(`Windows: ${fmt(wc)} × ${fmt(ww * toFeet)} ft × ${fmt(wh * toFeet)} ft = ${fmt(windowArea, 2)} sq ft`);
      if (doorArea > 0) working.push(`Doors / garage doors: ${fmt(dc)} × ${fmt(dw * toFeet)} ft × ${fmt(dh * toFeet)} ft = ${fmt(doorArea, 2)} sq ft`);
    }
  } else {
    const a = num(knownArea);
    if (a === null) error = "Enter the total wall area in square feet.";
    else if (Number.isNaN(a) || a <= 0) error = "Wall area must be greater than 0.";
    else {
      wallArea = a;
      working.push(`Net wall area entered: ${fmt(a, 2)} sq ft`);
    }
  }

  const openings = windowArea + doorArea;
  const net = wallArea + gableArea - openings;
  if (!error && net <= 0) error = "Openings are as large as the wall area. Check the window and door sizes.";

  const wasteNum = waste.trim() === "" ? 0 : (num(waste) as number);
  if (!error && (Number.isNaN(wasteNum) || wasteNum < 0)) error = "Waste allowance must be 0 or more.";
  const cov = num(coverage);
  if (!error && cov !== null && (Number.isNaN(cov) || cov <= 0)) error = "Coverage per carton must be greater than 0.";
  const priceNum = num(price);
  if (!error && priceNum !== null && (Number.isNaN(priceNum) || priceNum < 0)) error = "Price cannot be negative.";

  const gross = wallArea + gableArea;
  const withWaste = net * (1 + wasteNum / 100);
  const squares = withWaste / 100;
  const squaresExact = net / 100;
  const cartons = cov !== null && !Number.isNaN(cov) && cov > 0 ? Math.ceil(withWaste / cov - 1e-9) : null;

  if (!error) {
    if (mode === "walls") {
      working.push(`Gross area: ${fmt(wallArea, 2)} + ${fmt(gableArea, 2)} = ${fmt(gross, 2)} sq ft`);
      if (openings > 0) working.push(`Minus openings: ${fmt(gross, 2)} − ${fmt(openings, 2)} = ${fmt(net, 2)} sq ft`);
    }
    if (wasteNum > 0) working.push(`With ${fmt(wasteNum)}% waste: ${fmt(net, 2)} × ${fmt(1 + wasteNum / 100)} = ${fmt(withWaste, 2)} sq ft`);
    working.push(`Squares: ${fmt(withWaste, 2)} ÷ 100 = ${fmt(squares)} squares`);
    if (cartons !== null && cov !== null) {
      working.push(`Cartons: ${fmt(withWaste, 2)} ÷ ${fmt(cov)} = ${fmt(withWaste / cov)} → ${cartons} carton${cartons === 1 ? "" : "s"}`);
    }
  }

  const rows: [string, string][] = [
    ["Wall area (sq ft)", fmt(wallArea, 2)],
  ];
  if (mode === "walls") {
    rows.push(["Gable area (sq ft)", fmt(gableArea, 2)]);
    rows.push(["Openings deducted (sq ft)", fmt(openings, 2)]);
  }
  rows.push(["Net siding area (sq ft)", fmt(net, 2)]);
  rows.push(["Area with waste (sq ft)", fmt(withWaste, 2)]);
  rows.push(["Squares before waste", fmt(squaresExact)]);
  rows.push(["Squares to order", `${fmt(squares)} (${Math.ceil(squares - 1e-9)} rounded up)`]);
  if (cartons !== null) rows.push(["Cartons to buy", String(cartons)]);
  if (priceNum !== null && !Number.isNaN(priceNum)) {
    rows.push(["Estimated material cost", `$${money(squares * priceNum)}`]);
    rows.push(["Cost at whole squares", `$${money(Math.ceil(squares - 1e-9) * priceNum)}`]);
  }

  const modeBtn = (id: Mode, label: string) => (
    <button
      key={id}
      type="button"
      role="radio"
      aria-checked={mode === id}
      onClick={() => setMode(id)}
      className={`rounded-lg border px-3 py-1.5 text-sm ${
        mode === id
          ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
          : "border-zinc-300 dark:border-zinc-700"
      }`}
    >
      {label}
    </button>
  );

  const smallField = (label: string, value: string, set: (v: string) => void) => (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input className={inputClass} inputMode="decimal" value={value} onChange={(e) => set(e.target.value)} />
    </label>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Enter the length and height of each wall, add any gable ends, and subtract windows and doors to get the siding
        you need in square feet, squares (100 sq ft) and cartons. Or start from a wall area you already know.
      </p>

      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Calculation">
        {modeBtn("walls", "Walls, gables & openings")}
        {modeBtn("area", "Known wall area")}
      </div>

      {mode === "walls" ? (
        <>
          <label className="block max-w-xs text-sm">
            <span className="mb-1 block font-medium">Length / height unit</span>
            <select className={inputClass} value={unit} onChange={(e) => setUnit(e.target.value as LenUnit)}>
              {LEN_UNITS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Walls (leave unused rows blank)</legend>
            {walls.map((w, i) => (
              <div key={i} className="grid grid-cols-3 gap-2">
                <label className="block text-sm">
                  <span className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400">Wall {i + 1} length</span>
                  <input className={inputClass} inputMode="decimal" value={w.length} onChange={(e) => updateWall(i, "length", e.target.value)} />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400">Height</span>
                  <input className={inputClass} inputMode="decimal" value={w.height} onChange={(e) => updateWall(i, "height", e.target.value)} />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400">How many</span>
                  <input className={inputClass} inputMode="decimal" value={w.count} onChange={(e) => updateWall(i, "count", e.target.value)} />
                </label>
              </div>
            ))}
            {walls.length < 8 ? (
              <button
                type="button"
                onClick={() => setWalls((p) => [...p, { length: "", height: "", count: "1" }])}
                className="rounded-md border border-zinc-300 px-2 py-1 text-xs dark:border-zinc-700"
              >
                + Add wall
              </button>
            ) : null}
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Gable ends (triangular ends under the roof)</legend>
            <div className="grid grid-cols-3 gap-2">
              {smallField("Number of gables", gables, setGables)}
              {smallField("Gable width", gableWidth, setGableWidth)}
              {smallField("Gable height", gableHeight, setGableHeight)}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Openings to subtract</legend>
            <div className="grid grid-cols-3 gap-2">
              {smallField("Windows", winCount, setWinCount)}
              {smallField("Window width", winW, setWinW)}
              {smallField("Window height", winH, setWinH)}
              {smallField("Doors", doorCount, setDoorCount)}
              {smallField("Door width", doorW, setDoorW)}
              {smallField("Door height", doorH, setDoorH)}
            </div>
            <p className="text-xs text-zinc-500">
              Openings of different sizes: use the average size, or work out the total opening area and enter it as one
              opening (count 1, width = area, height = 1).
            </p>
          </fieldset>
        </>
      ) : (
        <label className="block max-w-xs text-sm">
          <span className="mb-1 block font-medium">Net wall area (sq ft)</span>
          <input className={inputClass} inputMode="decimal" value={knownArea} onChange={(e) => setKnownArea(e.target.value)} />
        </label>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {smallField("Extra for waste (%)", waste, setWaste)}
        <div className="space-y-1">
          {smallField("Coverage per carton (sq ft)", coverage, setCoverage)}
          <div className="flex flex-wrap gap-1" aria-label="Coverage presets">
            {COVERAGE_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setCoverage(p.value)}
                className={`rounded-md border px-1.5 py-0.5 font-mono text-xs ${
                  coverage === p.value ? "border-zinc-900 dark:border-zinc-100" : "border-zinc-300 dark:border-zinc-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Price per square (optional)</span>
          <input className={inputClass} inputMode="decimal" placeholder="e.g. 350" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      ) : (
        <div className="space-y-3" aria-live="polite">
          <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {wasteNum > 0 ? `Siding needed including ${fmt(wasteNum)}% waste` : "Siding needed"}
            </p>
            <p className="font-mono text-2xl font-semibold">{fmt(squares, 2)} squares</p>
            <p className="text-xs text-zinc-500">
              {fmt(withWaste, 2)} sq ft · order {Math.ceil(squares - 1e-9)} square{Math.ceil(squares - 1e-9) === 1 ? "" : "s"}
              {cartons !== null ? ` · ${cartons} carton${cartons === 1 ? "" : "s"}` : ""}
            </p>
          </div>
          <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                <dt className="text-xs text-zinc-600 dark:text-zinc-400">{k}</dt>
                <dd className="font-mono text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-lg bg-zinc-50 p-3 font-mono text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {working.map((w) => (
              <p key={w}>{w}</p>
            ))}
          </div>
          <p className="text-xs text-zinc-500">
            One square of siding is 100 sq ft. A carton of vinyl siding commonly covers 100 sq ft (1 square) or 200 sq ft
            (2 squares), depending on the profile; check the label on the product you are buying.
          </p>
        </div>
      )}
    </div>
  );
}
