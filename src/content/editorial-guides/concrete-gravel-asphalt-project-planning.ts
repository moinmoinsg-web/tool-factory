import type { EditorialGuide } from "./types";

export const concreteGravelAsphaltGuide: EditorialGuide = {
  slug: "concrete-gravel-asphalt-project-planning",
  title: "Concrete, Gravel & Asphalt Project Planning: How to Avoid Costly Ordering Mistakes",
  metaTitle: "Concrete, Gravel & Asphalt Planning: Avoid Costly Ordering Mistakes",
  metaDescription:
    "Plan concrete, gravel and asphalt orders correctly: depth and thickness, compaction, tons versus cubic yards, density and waste. Includes verified worked examples for driveways, bases and slabs.",
  summary:
    "How depth, compaction, density and the difference between tons and cubic yards affect concrete, gravel and asphalt orders, with checked worked examples.",
  categoryIds: ["home"],
  relatedToolSlugs: [
    "gravel-calculator",
    "asphalt-calculator",
    "cubic-yard-calculator",
    "cubic-feet-calculator",
    "square-footage-calculator",
  ],
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  intro: [
    {
      type: "p",
      text: "Concrete, gravel and asphalt are heavy, bulky and usually delivered in one trip. Ordering too little can mean a second delivery charge, a delay while a crew waits, or a joint where fresh material meets material that has already set. Ordering too much means paying for material you cannot use and finding somewhere to put it. Most of these problems come from a handful of planning mistakes that are easy to avoid once you know where they happen.",
    },
    {
      type: "p",
      text: "This guide covers the planning decisions that matter most: choosing depth, accounting for compaction, understanding tons versus cubic yards, and applying a sensible allowance. It uses worked examples that you can reproduce with the calculators on this site.",
    },
  ],
  sections: [
    {
      id: "measure",
      heading: "1. Start with accurate measurements",
      blocks: [
        {
          type: "p",
          text: "Every estimate starts with area. For a rectangle, multiply length by width. For a circle, use π × radius². For a triangle, use base × height ÷ 2. Irregular areas can be split into these shapes and added together. The [Square Footage Calculator](/tools/square-footage-calculator) handles these shapes.",
        },
        {
          type: "p",
          text: "Measure to the edges of the finished surface, not the edges of the excavation, and note units. Lengths are usually in feet or meters, while depths are usually in inches or centimeters. Mixing them is the single most common calculation error.",
        },
        {
          type: "callout",
          title: "Depth error example",
          text: "A 400 sq ft area at 4 inches deep is 400 × (4 ÷ 12) ≈ 133.33 cubic feet. If 4 is mistakenly used as feet, the result is 1,600 cubic feet, twelve times too much.",
        },
      ],
    },
    {
      id: "depth",
      heading: "2. Choosing depth and thickness",
      blocks: [
        {
          type: "p",
          text: "Depth has a direct, proportional effect on quantity: doubling the depth doubles the material. It is also where design requirements matter, because the right depth depends on the load, the soil and local practice.",
        },
        {
          type: "ul",
          items: [
            "**Gravel driveways** are often built in layers, with a coarser base and a finer surface layer. Each layer should be estimated separately.",
            "**Gravel bases under patios and pavers** are commonly a few inches thick after compaction, depending on the design.",
            "**Concrete slabs** for patios and sheds are often around 4 inches thick, while driveways that carry vehicles are often thicker.",
            "**Asphalt driveways** are often laid in one or two lifts with a compacted thickness of a few inches.",
          ],
        },
        {
          type: "p",
          text: "These are general descriptions, not specifications. Follow the design, the product instructions or the advice of a qualified contractor for structural work.",
        },
      ],
    },
    {
      id: "compaction",
      heading: "3. Compaction: why the delivered amount is more than the finished volume",
      blocks: [
        {
          type: "p",
          text: "Loose material takes up more space than the same material after it has been compacted. Gravel and crushed stone settle under rolling and traffic, and asphalt is deliberately compacted with a roller after it is laid. If you order exactly the finished volume, you may end up with a thinner layer than planned.",
        },
        {
          type: "p",
          text: "There are two ways to handle this. The first is to add a percentage allowance to the finished volume, commonly 5–10% for gravel. The second, more precise way is to ask the supplier how much loose material is needed to achieve a compacted depth, and use that figure.",
        },
        { type: "h3", text: "Asphalt thickness" },
        {
          type: "p",
          text: "For asphalt, always calculate with the compacted thickness. The [Asphalt Calculator](/tools/asphalt-calculator) assumes the thickness you enter is the finished, compacted thickness. If a contractor tells you the loose thickness instead, the compacted layer will be thinner, and using the loose figure would overstate the tonnage.",
        },
      ],
    },
    {
      id: "tons-yards",
      heading: "4. Tons versus cubic yards",
      blocks: [
        {
          type: "p",
          text: "Cubic yards measure volume; tons measure weight. Suppliers may quote either, so compare quotes in the same unit. The conversion depends on density, which varies with the material, particle size and moisture.",
        },
        {
          type: "pre",
          text: "Tons = cubic yards × density (tons per cubic yard)\nTons = cubic feet × density (lb per cubic foot) ÷ 2,000",
        },
        {
          type: "table",
          caption: "Typical densities used by our calculators",
          headers: ["Material", "Typical density", "Weight per cubic yard"],
          rows: [
            ["Gravel (typical)", "1.4 tons per yd³", "2,800 lb"],
            ["Pea gravel", "1.35 tons per yd³", "2,700 lb"],
            ["Crushed stone", "1.5 tons per yd³", "3,000 lb"],
            ["Hot-mix asphalt", "145 lb per ft³", "3,915 lb (about 1.96 tons)"],
            ["Dense-mix asphalt", "148 lb per ft³", "3,996 lb (about 2.00 tons)"],
          ],
        },
        {
          type: "p",
          text: "Tons on this site are US short tons of 2,000 lb. A metric tonne is 1,000 kg, about 2,204.62 lb, or about 1.1023 short tons. If a supplier quotes in tonnes, convert before comparing.",
        },
      ],
    },
    {
      id: "gravel-example",
      heading: "5. Worked example: gravel driveway",
      blocks: [
        {
          type: "p",
          text: "A driveway is 40 ft long and 10 ft wide, with 4 inches of gravel. The area is 400 sq ft. The volume is 400 × (4 ÷ 12) ≈ 133.33 cubic feet, or 133.33 ÷ 27 ≈ 4.94 cubic yards. With a 10% allowance, that is about 5.43 cubic yards. At 1.4 tons per cubic yard, the order is about 7.60 tons.",
        },
        {
          type: "pre",
          text: "Area   = 40 × 10 = 400 sq ft\nVolume = 400 × (4 ÷ 12) = 133.3333 ft³\n       = 133.3333 ÷ 27 ≈ 4.9383 yd³\n+10%   = 4.9383 × 1.10 ≈ 5.4321 yd³\nTons   = 5.4321 × 1.4 ≈ 7.6049 tons",
        },
        {
          type: "p",
          text: "Without the allowance, the order would be 4.9383 × 1.4 ≈ 6.91 tons, about 0.69 tons less. If the stone compacts more than expected, that difference can show up as a thinner surface. The [Gravel Calculator](/tools/gravel-calculator) performs these steps and can estimate cost from a price per ton or per yard.",
        },
        { type: "h3", text: "Layered driveway" },
        {
          type: "p",
          text: "If the same driveway has a 4 inch crushed stone base and a 2 inch gravel surface, calculate each layer separately. The base is 400 × (4 ÷ 12) ≈ 133.33 cubic feet ≈ 4.94 cubic yards; at 1.5 tons per cubic yard for crushed stone, that is about 7.41 tons before allowance. The surface is half the depth, so 66.67 cubic feet ≈ 2.47 cubic yards; at 1.4 tons per cubic yard, about 3.46 tons before allowance.",
        },
      ],
    },
    {
      id: "concrete-example",
      heading: "6. Worked example: concrete slab",
      blocks: [
        {
          type: "p",
          text: "A patio slab is 12 ft by 16 ft and 4 inches thick. The volume is 12 × 16 × (4 ÷ 12) = 64 cubic feet, or 64 ÷ 27 ≈ 2.37 cubic yards. With a 10% allowance, the order is about 2.61 cubic yards.",
        },
        {
          type: "pre",
          text: "Volume = 12 × 16 × (4 ÷ 12) = 192 × 0.333333 = 64 ft³\n       = 64 ÷ 27 ≈ 2.3704 yd³\n+10%   = 2.3704 × 1.10 ≈ 2.6074 yd³",
        },
        {
          type: "p",
          text: "Use the [Cubic Yard Calculator](/tools/cubic-yard-calculator) for slabs, footings and circular pads. Ready-mix suppliers may have minimum order quantities or charge for small loads, so check before ordering a small amount. For bagged concrete, the [Cubic Feet Calculator](/tools/cubic-feet-calculator) gives the volume in cubic feet, which you can divide by the yield printed on each bag.",
        },
        { type: "h3", text: "Subgrade and forms" },
        {
          type: "p",
          text: "If the ground under a slab is uneven, some areas will be thicker than planned. Forms that bow outward also increase volume. Both are reasons to include an allowance rather than ordering the exact calculated volume.",
        },
      ],
    },
    {
      id: "asphalt-example",
      heading: "7. Worked example: asphalt driveway",
      blocks: [
        {
          type: "p",
          text: "A driveway is 50 ft long and 12 ft wide, paved 3 inches thick after compaction. The area is 600 sq ft. The volume is 600 × (3 ÷ 12) = 150 cubic feet. At 145 lb per cubic foot, the weight is 21,750 lb, or 10.875 tons.",
        },
        {
          type: "pre",
          text: "Area   = 50 × 12 = 600 sq ft\nVolume = 600 × (3 ÷ 12) = 150 ft³\nWeight = 150 × 145 = 21,750 lb\nTons   = 21,750 ÷ 2,000 = 10.875 tons\n+5%    = 10.875 × 1.05 ≈ 11.4188 tons",
        },
        { type: "h3", text: "Coverage check" },
        {
          type: "p",
          text: "One ton of asphalt at 145 lb per cubic foot is 2,000 ÷ 145 ≈ 13.79 cubic feet. At 3 inches (0.25 ft) thick, that covers 13.79 ÷ 0.25 ≈ 55.17 sq ft. So 600 sq ft needs 600 ÷ 55.17 ≈ 10.875 tons, which matches the calculation above.",
        },
        {
          type: "p",
          text: "If the mix is a dense mix at 148 lb per cubic foot, the same driveway needs 150 × 148 ÷ 2,000 = 11.1 tons. Density matters, so ask the supplier which mix they will deliver.",
        },
      ],
    },
    {
      id: "cost",
      heading: "8. Comparing costs fairly",
      blocks: [
        {
          type: "p",
          text: "When one supplier quotes per ton and another quotes per cubic yard, convert one quote to the other unit using density, and include delivery. For example, gravel at $30 per ton and 1.4 tons per cubic yard is equivalent to $42 per cubic yard before delivery. A quote of $45 per cubic yard delivered may still be cheaper than $30 per ton plus a separate delivery fee.",
        },
        {
          type: "pre",
          text: "Price per yd³ = price per ton × tons per yd³\n$30 × 1.4 = $42 per yd³",
        },
      ],
    },
    {
      id: "mistakes",
      heading: "9. Costly ordering mistakes to avoid",
      blocks: [
        {
          type: "ol",
          items: [
            "**Entering inches as feet** for depth or thickness, which multiplies the result by 12.",
            "**Ordering the finished volume** without allowing for compaction or settling.",
            "**Using loose asphalt thickness** instead of compacted thickness.",
            "**Comparing tons with cubic yards** without converting by density.",
            "**Using a typical density** when the supplier's material is significantly different.",
            "**Confusing short tons and metric tonnes.**",
            "**Ignoring delivery minimums and fees** when comparing quotes.",
            "**Rounding down** to a convenient number instead of rounding up.",
          ],
        },
        {
          type: "p",
          text: "See the [Home & DIY calculators](/categories/home) for every estimator mentioned here, and the [material estimation guide](/guides/home-diy-material-estimation-guide) for roofing, siding and mulch examples.",
        },
      ],
    },
  ],
};
