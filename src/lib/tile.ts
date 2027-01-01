export type TileArea = { length: number; width: number };

export type TileInput = {
  areas: TileArea[];
  excluded: number;
  tileLength: number;
  tileWidth: number;
  tilesPerBox: number;
  waste: number;
  purchase: "boxes" | "loose";
  grout: boolean;
  groutCoverage: number;
  mortar: boolean;
  mortarCoverage: number;
  boxPrice: number;
  groutPrice: number;
  mortarPrice: number;
  tax: number;
};

function up(n: number): number {
  return Math.ceil(n - 1e-9);
}

export function calculateTile(i: TileInput) {
  const areas = i.areas.map((a) => ({ ...a, area: a.length * a.width }));
  const gross = areas.reduce((sum, a) => sum + a.area, 0);
  const net = gross - i.excluded;
  const wasteFactor = 1 + i.waste / 100;
  const tileArea = (i.tileLength * i.tileWidth) / 144;
  const baseTiles = up(net / tileArea);
  const tilesNeeded = up((net / tileArea) * wasteFactor);
  const boxes = i.purchase === "boxes" ? up(tilesNeeded / i.tilesPerBox) : 0;
  const purchasedTiles = i.purchase === "boxes" ? boxes * i.tilesPerBox : tilesNeeded;
  const purchasedArea = purchasedTiles * tileArea;
  const supplyArea = net * wasteFactor;
  const groutBags = i.grout ? up(supplyArea / i.groutCoverage) : 0;
  const mortarBags = i.mortar ? up(supplyArea / i.mortarCoverage) : 0;

  const tileCost =
    i.purchase === "boxes"
      ? boxes * i.boxPrice
      : (purchasedTiles * i.boxPrice) / i.tilesPerBox;
  const groutCost = groutBags * i.groutPrice;
  const mortarCost = mortarBags * i.mortarPrice;
  const subtotal = tileCost + groutCost + mortarCost;
  const tax = (subtotal * i.tax) / 100;
  const total = subtotal + tax;

  return {
    areas, gross, net, tileArea, baseTiles, tilesNeeded, boxes, purchasedTiles,
    purchasedArea, supplyArea, groutBags, mortarBags, tileCost, groutCost,
    mortarCost, subtotal, tax, total,
  };
}
