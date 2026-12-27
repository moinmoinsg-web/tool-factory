import type { EditorialGuide } from "./types";

export const unitConversionReferenceGuide: EditorialGuide = {
  slug: "unit-conversion-reference-guide",
  title: "Practical Unit Conversion Reference for Builders, Cooks & Everyday Projects",
  metaTitle: "Unit Conversion Reference: Metric & Imperial Tables for Builders, Cooks & Everyday Use",
  metaDescription:
    "A practical metric and imperial conversion reference with exact factors, quick tables for length, weight, temperature and area, and worked examples that avoid common unit mistakes.",
  summary:
    "Exact conversion factors, quick-reference tables and worked examples for length, weight, temperature and area, with the metric and imperial pitfalls that cause the most mistakes.",
  categoryIds: ["converters", "home"],
  relatedToolSlugs: [
    "cm-to-inches",
    "mm-to-inches",
    "inches-to-feet",
    "feet-to-meters",
    "kg-to-lbs",
    "pounds-to-ounces",
    "grams-to-ounces",
    "km-to-miles",
    "celsius-to-fahrenheit",
    "fahrenheit-to-celsius",
    "acres-to-square-feet",
    "square-footage-calculator",
  ],
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  intro: [
    {
      type: "p",
      text: "Conversions are simple arithmetic, but unit mistakes are among the most expensive errors in building, cooking and everyday planning. A measurement read in centimeters but entered as inches, or a decimal foot confused with feet and inches, can throw a result off by a large factor. This reference collects the exact conversion factors used by our converters, gives quick tables for common values, and shows worked examples of the conversions people most often get wrong.",
    },
  ],
  sections: [
    {
      id: "exact-factors",
      heading: "1. Exact conversion factors",
      blocks: [
        {
          type: "p",
          text: "Since 1959, the international yard and pound have been defined in metric terms. That means the factors below are exact by definition, not rounded approximations.",
        },
        {
          type: "table",
          caption: "Exact defined factors",
          headers: ["Quantity", "Exact relationship"],
          rows: [
            ["Length", "1 inch = 25.4 mm = 2.54 cm"],
            ["Length", "1 foot = 12 inches = 0.3048 m"],
            ["Length", "1 yard = 3 feet = 0.9144 m"],
            ["Distance", "1 mile = 1,760 yards = 1.609344 km"],
            ["Mass", "1 pound = 0.45359237 kg"],
            ["Mass", "1 ounce (avoirdupois) = 28.349523125 g"],
            ["Mass", "1 pound = 16 ounces"],
            ["Area", "1 acre = 43,560 sq ft"],
            ["Area", "1 m² ≈ 10.7639 sq ft"],
          ],
        },
      ],
    },
    {
      id: "length",
      heading: "2. Length: millimeters, centimeters, inches and feet",
      blocks: [
        {
          type: "table",
          caption: "Common length conversions",
          headers: ["Metric", "Inches", "Feet and inches"],
          rows: [
            ["10 mm", "0.3937 in", "—"],
            ["100 mm", "3.9370 in", "—"],
            ["30 cm", "11.8110 in", "—"],
            ["100 cm", "39.3701 in", "3 ft 3.37 in"],
            ["180 cm", "70.8661 in", "5 ft 10.87 in"],
            ["1 m", "39.3701 in", "3 ft 3.37 in"],
            ["2 m", "78.7402 in", "6 ft 6.74 in"],
          ],
        },
        { type: "h3", text: "Worked example: 180 cm to feet and inches" },
        {
          type: "p",
          text: "Divide by 2.54 to get inches: 180 ÷ 2.54 ≈ 70.8661 in. Divide by 12 to get feet: 70.8661 ÷ 12 ≈ 5.9055 ft, which is 5 whole feet. The remainder is 0.9055 × 12 ≈ 10.866 in, so 180 cm is about 5 ft 10.87 in. Use [CM to Inches](/tools/cm-to-inches) and [Inches to Feet](/tools/inches-to-feet) for these steps.",
        },
        {
          type: "pre",
          text: "180 ÷ 2.54 = 70.86614 in\n70.86614 ÷ 12 = 5.90551 ft\n0.90551 × 12 = 10.866 in\n→ 5 ft 10.87 in",
        },
        { type: "h3", text: "Worked example: 6 feet to meters" },
        {
          type: "p",
          text: "Multiply by 0.3048: 6 × 0.3048 = 1.8288 m. The reverse, meters to feet, divides by 0.3048. The [Feet to Meters Converter](/tools/feet-to-meters) handles both directions. For small parts and hardware, [MM to Inches](/tools/mm-to-inches) converts millimeters using 25.4 mm per inch; for example, 10 mm is 10 ÷ 25.4 ≈ 0.3937 in.",
        },
      ],
    },
    {
      id: "feet-inches",
      heading: "3. Decimal feet versus feet and inches",
      blocks: [
        {
          type: "p",
          text: "This is one of the most common mistakes on building sites. Decimal feet and feet-and-inches notation look similar but are different. In decimal feet, the part after the decimal point is tenths and hundredths of a foot. In feet-and-inches notation, it is inches, and there are 12 inches in a foot.",
        },
        {
          type: "table",
          caption: "Same-looking values, different lengths",
          headers: ["Written as", "Means", "In inches"],
          rows: [
            ["5.5 ft (decimal)", "5 and a half feet", "66 in"],
            ["5 ft 5 in", "5 feet plus 5 inches", "65 in"],
            ["5.8 ft (decimal)", "5.8 feet", "69.6 in"],
            ["5 ft 8 in", "5 feet plus 8 inches", "68 in"],
            ["68 in", "5 ft 8 in", "68 in"],
          ],
        },
        {
          type: "p",
          text: "To convert feet and inches to decimal feet, divide the inches by 12 and add: 5 ft 8 in = 5 + 8 ÷ 12 = 5 + 0.6667 = 5.6667 ft. To go the other way, take the decimal part and multiply by 12: 0.6667 × 12 ≈ 8 in.",
        },
      ],
    },
    {
      id: "weight",
      heading: "4. Weight: kilograms, pounds, ounces and grams",
      blocks: [
        {
          type: "table",
          caption: "Common weight conversions",
          headers: ["From", "To"],
          rows: [
            ["1 kg", "2.2046 lb"],
            ["70 kg", "154.32 lb"],
            ["100 kg", "220.46 lb"],
            ["1 lb", "453.59 g = 16 oz"],
            ["1 oz", "28.35 g"],
            ["100 g", "3.5274 oz"],
            ["250 g", "8.8185 oz"],
            ["500 g", "17.6370 oz"],
          ],
        },
        { type: "h3", text: "Worked example: 70 kg to pounds" },
        {
          type: "p",
          text: "Divide by 0.45359237: 70 ÷ 0.45359237 ≈ 154.32 lb. The [KG to LBS Converter](/tools/kg-to-lbs) works in both directions.",
        },
        { type: "h3", text: "Worked example: a recipe calling for 250 g" },
        {
          type: "p",
          text: "Divide by 28.349523125: 250 ÷ 28.349523125 ≈ 8.82 oz. For pounds and ounces together, [Pounds to Ounces](/tools/pounds-to-ounces) uses 16 oz per pound, and [Grams to Ounces](/tools/grams-to-ounces) converts between grams and ounces.",
        },
        {
          type: "callout",
          title: "Weight ounces are not fluid ounces",
          text: "An ounce of weight measures mass. A fluid ounce measures volume. One US fluid ounce of water weighs about 1.04 oz, but oil, flour and honey all weigh different amounts per fluid ounce. Convert volume to weight using the density of the ingredient, not a fixed factor.",
        },
      ],
    },
    {
      id: "cooking",
      heading: "5. Cooking volumes: cups, spoons and gallons",
      blocks: [
        {
          type: "p",
          text: "Kitchen volumes differ between countries, which is a frequent source of confusion in recipes.",
        },
        {
          type: "table",
          caption: "Common kitchen volumes",
          headers: ["Measure", "Metric equivalent"],
          rows: [
            ["1 US cup", "about 236.6 ml"],
            ["1 metric cup", "250 ml"],
            ["1 US tablespoon", "about 14.79 ml"],
            ["1 US teaspoon", "about 4.93 ml"],
            ["1 US fluid ounce", "about 29.57 ml"],
            ["1 US gallon", "about 3.785 L"],
            ["1 imperial gallon", "about 4.546 L"],
          ],
        },
        {
          type: "p",
          text: "A recipe written with cups in the United States and the same recipe written with metric cups differ by about 5.7% per cup. For most home cooking that is tolerable, but for baking, where ratios matter, weighing ingredients in grams is more reliable than measuring by volume.",
        },
      ],
    },
    {
      id: "temperature",
      heading: "6. Temperature: Celsius and Fahrenheit",
      blocks: [
        {
          type: "p",
          text: "Temperature scales have different zero points, so conversion needs both a multiplier and an offset.",
        },
        {
          type: "pre",
          text: "°F = °C × 9/5 + 32\n°C = (°F − 32) × 5/9",
        },
        {
          type: "table",
          caption: "Common temperatures",
          headers: ["Celsius", "Fahrenheit", "Typical use"],
          rows: [
            ["−40 °C", "−40 °F", "The point where both scales meet"],
            ["0 °C", "32 °F", "Water freezes"],
            ["20 °C", "68 °F", "Room temperature"],
            ["37 °C", "98.6 °F", "Body temperature"],
            ["100 °C", "212 °F", "Water boils at sea level"],
            ["180 °C", "356 °F", "Moderate oven"],
            ["176.67 °C", "350 °F", "Moderate oven (Fahrenheit recipe)"],
            ["220 °C", "428 °F", "Hot oven"],
          ],
        },
        { type: "h3", text: "Worked example: 350 °F to Celsius" },
        {
          type: "p",
          text: "(350 − 32) × 5/9 = 318 × 5/9 = 1,590 ÷ 9 ≈ 176.67 °C. Many ovens are set in 5 or 10 degree steps, so this is often rounded to 175 °C or 180 °C depending on the recipe. Use [Fahrenheit to Celsius](/tools/fahrenheit-to-celsius) or [Celsius to Fahrenheit](/tools/celsius-to-fahrenheit).",
        },
        {
          type: "p",
          text: "For temperature differences rather than temperatures, only the multiplier applies: a rise of 10 °C is a rise of 18 °F.",
        },
      ],
    },
    {
      id: "distance-area",
      heading: "7. Distance and area",
      blocks: [
        { type: "h3", text: "Kilometers and miles" },
        {
          type: "p",
          text: "Divide kilometers by 1.609344 to get miles. A 100 km drive is 100 ÷ 1.609344 ≈ 62.14 miles. A 5 km run is about 3.11 miles. Use [KM to Miles](/tools/km-to-miles).",
        },
        { type: "h3", text: "Acres and square feet" },
        {
          type: "p",
          text: "One acre is 43,560 sq ft, so a quarter-acre lot is 0.25 × 43,560 = 10,890 sq ft. Use [Acres to Square Feet](/tools/acres-to-square-feet).",
        },
        { type: "h3", text: "Square meters and square feet" },
        {
          type: "p",
          text: "Area factors are the square of length factors. Because 1 m = 3.28084 ft, 1 m² = 3.28084² ≈ 10.7639 sq ft. A room of 20 m² is about 215.28 sq ft. Never multiply an area by the length factor. The [Square Footage Calculator](/tools/square-footage-calculator) calculates areas of common shapes and converts between square feet and square meters.",
        },
        {
          type: "pre",
          text: "1 m = 1 ÷ 0.3048 ≈ 3.280840 ft\n1 m² = 3.280840² ≈ 10.7639 sq ft\n20 m² × 10.7639 ≈ 215.28 sq ft",
        },
      ],
    },
    {
      id: "pitfalls",
      heading: "8. Metric and imperial pitfalls checklist",
      blocks: [
        {
          type: "ul",
          items: [
            "**Label every measurement with its unit** before calculating, especially when copying from drawings or product listings.",
            "**Do not read decimal feet as feet and inches.** 5.8 ft is 69.6 in; 5 ft 8 in is 68 in.",
            "**Convert each dimension to the same unit** before multiplying lengths to get an area or volume.",
            "**Square or cube the factor for areas and volumes.** 1 m³ ≈ 35.3147 ft³.",
            "**Keep full precision** until the final step, then round to a sensible number of decimals.",
            "**Check US versus imperial units** for gallons, fluid ounces and cups.",
            "**Separate weight from volume** in recipes; use ingredient density when converting between them.",
          ],
        },
        {
          type: "p",
          text: "Browse every converter on the [Unit converters](/categories/converters) page. If you are estimating building materials, the [Home & DIY material estimation guide](/guides/home-diy-material-estimation-guide) shows how converted measurements feed into volume and quantity calculations.",
        },
      ],
    },
  ],
};
