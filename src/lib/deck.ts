export type DeckInput = {
  length: number;
  width: number;
  boardWidth: number;
  gap: number;
  boardLength: number;
  waste: number;
  joistSpacing: number;
  screwsPerPoint: number;
  screwsPerBox: number;
  railing: "none" | "three" | "four";
  railingSection: number;
  reuse: boolean;
  boardPrice: number;
  joistPrice: number;
  screwBoxPrice: number;
  railingPrice: number;
  tax: number;
};

function up(n: number): number {
  return Math.ceil(n - 1e-9);
}

export function calculateDeck(i: DeckInput) {
  const area = i.length * i.width;
  const depth = i.width * 12;
  // N boards have N - 1 gaps between them.
  const exactRows = (depth + i.gap) / (i.boardWidth + i.gap);
  const rows = Math.max(1, up(exactRows));
  const piecesPerRow = Math.max(1, up(i.length / i.boardLength));
  const baseBoards = i.reuse
    ? up((rows * i.length) / i.boardLength)
    : rows * piecesPerRow;
  const wasteFactor = 1 + i.waste / 100;
  const boards = up(baseBoards * wasteFactor);

  const previousCoverage = (rows - 1) * (i.boardWidth + i.gap);
  const lastRowWidth = Math.min(i.boardWidth, depth - previousCoverage);

  const joistIntervals = Math.max(1, up((i.length * 12) / i.joistSpacing));
  const joists = joistIntervals + 1;
  const actualJoistSpacing = (i.length * 12) / joistIntervals;

  const buttJoints = (piecesPerRow - 1) * rows;
  const baseScrews = (rows * joists + buttJoints) * i.screwsPerPoint;
  const screws = up(baseScrews * wasteFactor);
  const screwBoxes = up(screws / i.screwsPerBox);

  const runs =
    i.railing === "none" ? [] :
    i.railing === "three" ? [i.width, i.length, i.width] :
    [i.width, i.length, i.width, i.length];
  const railingLength = runs.reduce((a, b) => a + b, 0);
  const railingSections = runs.reduce((a, run) => a + up(run / i.railingSection), 0);
  const railingPosts =
    i.railing === "none" ? 0 :
    i.railing === "four" ? railingSections :
    railingSections + 1;

  const boardCost = boards * i.boardPrice;
  const joistCost = joists * i.joistPrice;
  const screwCost = screwBoxes * i.screwBoxPrice;
  const railingCost = railingSections * i.railingPrice;
  const subtotal = boardCost + joistCost + screwCost + railingCost;
  const tax = subtotal * i.tax / 100;
  const total = subtotal + tax;

  return {
    area, exactRows, rows, piecesPerRow, baseBoards, boards, lastRowWidth,
    joistIntervals, joists, actualJoistSpacing, buttJoints, baseScrews, screws,
    screwBoxes, railingLength, railingSections, railingPosts,
    boardCost, joistCost, screwCost, railingCost, subtotal, tax, total,
  };
}
