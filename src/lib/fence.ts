export type FenceGate = { run: number; width: number };

export type FenceInput = {
  runs: number[];
  connection: "open" | "closed" | "separate";
  gates: FenceGate[];
  spacing: number;
  infill: "pickets" | "panels";
  picketWidth: number;
  gap: number;
  railsPerSection: number;
  railLength: number;
  waste: number;
  concrete: boolean;
  holeDiameter: number;
  holeDepth: number;
  postWidth: number;
  bagYield: number;
  postPrice: number;
  picketPrice: number;
  panelPrice: number;
  railPrice: number;
  gatePrice: number;
  bagPrice: number;
  tax: number;
};

function up(n: number): number {
  return Math.ceil(n - 1e-9);
}

export function calculateFence(i: FenceInput) {
  const runs = i.runs.map((length, index) => {
    const gates = i.gates.filter((g) => g.run === index);
    const gateLength = gates.reduce((sum, g) => sum + g.width, 0);
    let remaining = length - gateLength;
    if (Math.abs(remaining) < 1e-9) remaining = 0;
    const sections = remaining > 0 ? up(remaining / i.spacing) : 0;
    const sectionLength = sections > 0 ? remaining / sections : 0;
    const picketsPerSection =
      sections > 0 && i.infill === "pickets"
        ? Math.max(1, up((sectionLength * 12 + i.gap) / (i.picketWidth + i.gap)))
        : 0;
    return {
      length,
      gateCount: gates.length,
      gateLength,
      remaining,
      sections,
      sectionLength,
      picketsPerSection,
      pickets: sections * picketsPerSection,
    };
  });

  const totalLength = runs.reduce((s, r) => s + r.length, 0);
  const gateLength = runs.reduce((s, r) => s + r.gateLength, 0);
  const fenceLength = runs.reduce((s, r) => s + r.remaining, 0);
  const sections = runs.reduce((s, r) => s + r.sections, 0);
  const gateCount = i.gates.length;
  const edges = sections + gateCount;
  const posts =
    i.connection === "closed" ? edges :
    i.connection === "separate" ? edges + runs.length :
    edges + 1;

  const wasteFactor = 1 + i.waste / 100;
  const basePickets = runs.reduce((s, r) => s + r.pickets, 0);
  const pickets = i.infill === "pickets" ? up(basePickets * wasteFactor) : 0;
  const panels = i.infill === "panels" ? up(sections * wasteFactor) : 0;
  const baseRails = i.infill === "pickets" ? sections * i.railsPerSection : 0;
  const rails = up(baseRails * wasteFactor);

  const holeArea = Math.PI * Math.pow(i.holeDiameter / 2, 2);
  const postArea = Math.pow(i.postWidth, 2);
  const concretePerPost = i.concrete ? ((holeArea - postArea) * i.holeDepth) / 1728 : 0;
  const concreteVolume = concretePerPost * posts;
  const bags = i.concrete ? up(concreteVolume / i.bagYield) : 0;

  const postCost = posts * i.postPrice;
  const infillCost = i.infill === "pickets" ? pickets * i.picketPrice : panels * i.panelPrice;
  const railCost = rails * i.railPrice;
  const gateCost = gateCount * i.gatePrice;
  const concreteCost = bags * i.bagPrice;
  const subtotal = postCost + infillCost + railCost + gateCost + concreteCost;
  const tax = subtotal * i.tax / 100;
  const total = subtotal + tax;

  return {
    runs, totalLength, gateLength, fenceLength, sections, gateCount, posts,
    basePickets, pickets, panels, baseRails, rails,
    concretePerPost, concreteVolume, bags,
    postCost, infillCost, railCost, gateCost, concreteCost, subtotal, tax, total,
  };
}
