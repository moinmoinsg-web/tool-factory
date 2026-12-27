import type { EditorialGuide } from "./types";

export const homeDiyMaterialEstimationGuide: EditorialGuide = {
  slug: "home-diy-material-estimation-guide",
  title: "Complete Home & DIY Material Estimation Guide",
  metaTitle: "Home & DIY Material Estimation Guide: Concrete, Gravel, Asphalt & Siding",
  metaDescription:
    "How to estimate concrete, gravel, mulch, asphalt, roofing and siding from your measurements. Covers cubic feet, cubic yards, tons, waste factors and verified worked examples.",
  summary:
    "A practical walkthrough of how to turn tape-measure readings into the cubic yards, tons, squares and cartons that suppliers sell, with waste factors and checked worked examples.",
  categoryIds: ["home", "converters"],
  relatedToolSlugs: [
    "cubic-feet-calculator",
    "cubic-yard-calculator",
    "gravel-calculator",
    "asphalt-calculator",
    "roofing-calculator",
    "siding-calculator",
    "square-footage-calculator",
  ],
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  intro: [
    {
      type: "p",
      text: "Most DIY material orders go wrong in the same few places: a depth written in inches is multiplied as if it were feet, a volume in cubic feet is ordered as if it were cubic yards, or no allowance is made for compaction, cuts and waste. This guide explains the small set of calculations behind almost every home material estimate, shows how to apply a sensible waste factor, and works through examples with numbers you can check yourself.",
    },
    {
      type: "p",
      text: "You can follow the arithmetic by hand, or use the calculators linked in each section. Either way, the goal is the same: arrive at a quantity in the unit your supplier sells, rounded up to what they can actually deliver.",
    },
  ],
  sections: [
    {
      id: "units",
      heading: "1. The units that matter: cubic feet, cubic yards and tons",
      blocks: [
        {
          type: "p",
          text: "Bulk materials such as soil, mulch, sand, gravel and concrete are sold by volume. Bagged products are usually labelled in cubic feet, while loose deliveries from a landscape yard or ready-mix supplier are usually quoted in cubic yards. Some quarries and asphalt plants sell by weight instead, in US tons.",
        },
        {
          type: "table",
          caption: "Volume and weight conversions used in this guide",
          headers: ["Relationship", "Value"],
          rows: [
            ["1 cubic yard", "27 cubic feet (3 ft × 3 ft × 3 ft)"],
            ["1 cubic foot", "1,728 cubic inches"],
            ["1 cubic yard", "about 0.7646 cubic meters"],
            ["1 US short ton", "2,000 lb"],
            ["1 metric tonne", "1,000 kg, about 1.1023 US tons"],
          ],
        },
        {
          type: "p",
          text: "The [Cubic Feet Calculator](/tools/cubic-feet-calculator) is the natural choice when you are buying bags, and the [Cubic Yard Calculator](/tools/cubic-yard-calculator) is the natural choice when you are buying loose material by the yard. Both accept lengths in feet and convert the result between cubic feet, cubic yards and cubic meters.",
        },
      ],
    },
    {
      id: "volume",
      heading: "2. From measurements to volume",
      blocks: [
        {
          type: "p",
          text: "Volume is area multiplied by depth. The only complication is that area is usually measured in feet while depth is usually given in inches, so the depth must be converted to feet first by dividing by 12.",
        },
        {
          type: "pre",
          text: "Cubic feet  = area (sq ft) × (depth in inches ÷ 12)\nCubic yards = cubic feet ÷ 27",
        },
        { type: "h3", text: "Worked example: mulch for a garden bed" },
        {
          type: "p",
          text: "A bed measures 30 ft long and 10 ft wide, and you want 3 inches of mulch. The area is 30 × 10 = 300 sq ft. The depth is 3 ÷ 12 = 0.25 ft. The volume is 300 × 0.25 = 75 cubic feet, which is 75 ÷ 27 ≈ 2.78 cubic yards. If the mulch comes in 2 cubic foot bags, you need 75 ÷ 2 = 37.5, so 38 bags.",
        },
        {
          type: "pre",
          text: "Area   = 30 × 10 = 300 sq ft\nDepth  = 3 ÷ 12 = 0.25 ft\nVolume = 300 × 0.25 = 75 ft³ = 75 ÷ 27 ≈ 2.78 yd³\nBags   = 75 ÷ 2 = 37.5 → 38 bags (2 ft³ each)",
        },
        {
          type: "p",
          text: "For areas that are not rectangles, find the area first. A circle is π × radius², and a triangle is base × height ÷ 2. The [Square Footage Calculator](/tools/square-footage-calculator) handles these shapes if you would rather not calculate the area by hand.",
        },
      ],
    },
    {
      id: "waste",
      heading: "3. Waste, compaction and settling allowances",
      blocks: [
        {
          type: "p",
          text: "The calculated volume is the finished volume. In practice you usually need a little more: gravel and soil compact, mulch settles, concrete is lost in the pump or left in the wheelbarrow, and sheet materials such as siding and roofing are cut around edges and openings. The allowance is applied as a percentage:",
        },
        {
          type: "pre",
          text: "Quantity to order = calculated quantity × (1 + allowance % ÷ 100)",
        },
        {
          type: "table",
          caption: "Typical allowances (confirm with your supplier or installer)",
          headers: ["Material", "Common allowance", "Why"],
          rows: [
            ["Gravel and crushed stone", "5–10%", "Compaction and settling under traffic"],
            ["Concrete", "5–10%", "Spillage, uneven subgrade, forms that bow"],
            ["Mulch and soil", "0–10%", "Settling after watering"],
            ["Asphalt", "5–10%", "Irregular edges and thickness variation"],
            ["Roofing shingles", "10–15%", "Starter course, ridge caps, cuts and hips"],
            ["Siding", "10%", "Cuts around corners, windows and doors"],
          ],
        },
        {
          type: "p",
          text: "These ranges are rules of thumb, not standards. A simple rectangular driveway needs less extra than a winding path with many curves, and a complex roof with valleys and dormers needs more waste than a plain gable roof.",
        },
      ],
    },
    {
      id: "concrete",
      heading: "4. Concrete: slabs, footings and pads",
      blocks: [
        {
          type: "p",
          text: "Concrete is a volume calculation like any other, but it is less forgiving because a short load means a cold joint or a second delivery fee. Measure the length and width of the forms, use the planned slab thickness, and add an allowance.",
        },
        { type: "h3", text: "Worked example: a 10 ft × 10 ft slab, 4 inches thick" },
        {
          type: "p",
          text: "The area is 10 × 10 = 100 sq ft. At 4 inches, the depth is 4 ÷ 12 ≈ 0.3333 ft, so the volume is 100 × 0.3333 ≈ 33.33 cubic feet, or 33.33 ÷ 27 ≈ 1.23 cubic yards. With a 10% allowance, the order is 1.23 × 1.10 ≈ 1.36 cubic yards.",
        },
        {
          type: "pre",
          text: "Volume = 10 × 10 × (4 ÷ 12) = 33.3333 ft³\n       = 33.3333 ÷ 27 ≈ 1.2346 yd³\n+10%   = 1.2346 × 1.10 ≈ 1.3580 yd³",
        },
        {
          type: "p",
          text: "If you are using bagged concrete instead, check the yield printed on the bag, which is given in cubic feet, and divide the required cubic feet (including the allowance) by that yield, rounding up. Use the [Cubic Yard Calculator](/tools/cubic-yard-calculator) for slabs and footings, including circular pads.",
        },
      ],
    },
    {
      id: "gravel",
      heading: "5. Gravel: cubic yards versus tons",
      blocks: [
        {
          type: "p",
          text: "Gravel is often quoted by the ton even though the job is defined by volume. To convert, multiply cubic yards by the density in tons per cubic yard. The [Gravel Calculator](/tools/gravel-calculator) uses 1.4 tons per cubic yard as a typical value, with presets of 1.35 for pea gravel and 1.5 for crushed stone.",
        },
        { type: "h3", text: "Worked example: a patio base, 20 ft × 12 ft, 4 inches deep" },
        {
          type: "p",
          text: "The area is 240 sq ft. At 4 inches (0.3333 ft), the volume is 80 cubic feet, or 80 ÷ 27 ≈ 2.96 cubic yards. Adding 10% gives about 3.26 cubic yards. At 1.4 tons per cubic yard, that is about 4.56 tons.",
        },
        {
          type: "pre",
          text: "Area   = 20 × 12 = 240 sq ft\nVolume = 240 × (4 ÷ 12) = 80 ft³ = 80 ÷ 27 ≈ 2.9630 yd³\n+10%   = 2.9630 × 1.10 ≈ 3.2593 yd³\nTons   = 3.2593 × 1.4 ≈ 4.5630 tons",
        },
      ],
    },
    {
      id: "asphalt",
      heading: "6. Asphalt: ordering by compacted thickness",
      blocks: [
        {
          type: "p",
          text: "Asphalt is sold by the ton. The [Asphalt Calculator](/tools/asphalt-calculator) finds the volume from area and compacted thickness, then multiplies by density, using 145 lb per cubic foot as a typical hot-mix value, and divides by 2,000 to get tons.",
        },
        { type: "h3", text: "Worked example: a driveway 50 ft × 12 ft, 3 inches compacted" },
        {
          type: "pre",
          text: "Area   = 50 × 12 = 600 sq ft\nVolume = 600 × (3 ÷ 12) = 150 ft³\nWeight = 150 × 145 = 21,750 lb\nTons   = 21,750 ÷ 2,000 = 10.875 tons",
        },
        {
          type: "p",
          text: "That is 10.875 tons before any allowance. With 5% extra it becomes about 11.42 tons. Always use the compacted thickness: loose asphalt is thicker before it is rolled, so measuring the loose depth would overstate the order.",
        },
      ],
    },
    {
      id: "roofing-siding",
      heading: "7. Roofing and siding: squares, bundles and cartons",
      blocks: [
        {
          type: "p",
          text: "Roofing and siding are area materials. They are commonly sold by the square, where one square equals 100 sq ft, and packaged in bundles or cartons.",
        },
        { type: "h3", text: "Roofing worked example" },
        {
          type: "p",
          text: "A house has a 40 ft × 30 ft footprint and a 6/12 pitch. The pitch multiplier is √(1 + (6 ÷ 12)²) = √1.25 ≈ 1.1180, so the roof area is 1,200 × 1.1180 ≈ 1,341.64 sq ft. With 10% waste, that is about 1,475.80 sq ft, or about 14.76 squares. At 3 bundles per square, that is 44.28 bundles, rounded up to 45. The [Roofing Calculator](/tools/roofing-calculator) performs these steps.",
        },
        {
          type: "pre",
          text: "Multiplier = √(1 + 0.5²) = √1.25 ≈ 1.118034\nRoof area  = 1,200 × 1.118034 ≈ 1,341.64 sq ft\n+10%       ≈ 1,475.80 sq ft ≈ 14.758 squares\nBundles    = 14.758 × 3 ≈ 44.27 → 45 bundles",
        },
        { type: "h3", text: "Siding worked example" },
        {
          type: "p",
          text: "A 40 ft × 30 ft house has 9 ft walls. The wall area is 2 × (40 + 30) × 9 = 1,260 sq ft. Two gable ends, each 30 ft wide and 7.5 ft high, add 2 × (30 × 7.5 ÷ 2) = 225 sq ft. Eight windows of 3 ft × 5 ft remove 120 sq ft, and two doors of 3 ft × 7 ft remove 42 sq ft. The net area is 1,260 + 225 − 120 − 42 = 1,323 sq ft. With 10% waste, that is 1,455.3 sq ft, or about 14.55 squares. The [Siding Calculator](/tools/siding-calculator) also converts this into cartons using the coverage per carton.",
        },
        {
          type: "pre",
          text: "Walls   = 2 × (40 + 30) × 9 = 1,260 sq ft\nGables  = 2 × (30 × 7.5 ÷ 2) = 225 sq ft\nOpenings = 8 × 15 + 2 × 21 = 162 sq ft\nNet     = 1,260 + 225 − 162 = 1,323 sq ft\n+10%    = 1,455.3 sq ft ≈ 14.553 squares",
        },
      ],
    },
    {
      id: "checklist",
      heading: "8. A checklist before you order",
      blocks: [
        {
          type: "ol",
          items: [
            "Measure twice, and write down the units next to every number.",
            "Convert depths and thicknesses from inches to feet before multiplying.",
            "Calculate the finished volume or area.",
            "Add a waste or compaction allowance that suits the material and the shape of the job.",
            "Convert to the unit the supplier sells: cubic feet, cubic yards, tons, squares, bundles or cartons.",
            "Round up to whole bags, bundles, cartons or deliverable loads.",
            "Ask the supplier for the density or coverage of the specific product, and recalculate if it differs from the typical value.",
          ],
        },
        {
          type: "p",
          text: "For a deeper look at ordering stone and asphalt, including compaction and tonnage, read the [concrete, gravel and asphalt project planning guide](/guides/concrete-gravel-asphalt-project-planning). For mixed metric and imperial measurements, see the [unit conversion reference](/guides/unit-conversion-reference-guide). All of the estimators mentioned here are listed on the [Home & DIY calculators](/categories/home) page.",
        },
      ],
    },
  ],
};
