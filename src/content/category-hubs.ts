import type { ContentBlock } from "@/components/Editorial";

export type QuickPickRow = {
  need: string;
  /** Tool slug; must exist in src/content/tools. */
  slug: string;
  why: string;
};

export type CategoryHub = {
  /** Matches an id in src/content/categories.ts. */
  id: string;
  metaTitle: string;
  metaDescription: string;
  /** Short line under the H1. */
  intro: string;
  overview: ContentBlock[];
  quickPick: QuickPickRow[];
  guideSlugs: string[];
  updatedAt: string;
};

const UPDATED = "2026-12-27";

export const categoryHubs: CategoryHub[] = [
  {
    id: "home",
    metaTitle: "Home & DIY Calculators — Material Estimates for Roofing, Gravel, Asphalt & Siding",
    metaDescription:
      "Free Home & DIY calculators for roofing, gravel, asphalt, siding, cubic feet and cubic yards. Learn which estimator fits your project and how to avoid ordering mistakes.",
    intro:
      "Material estimators for roofing, driveways, landscaping and siding, with guidance on choosing the right one and ordering the right amount.",
    overview: [
      {
        type: "p",
        text: "Home improvement projects usually come down to one question before anything is bought: how much material do I need? The calculators in this category answer that question for the most common outdoor and exterior jobs. They turn measurements you can take with a tape measure, such as length, width, depth or pitch, into the units suppliers actually sell in, such as cubic yards, tons, roofing squares, bundles and siding cartons.",
      },
      { type: "h3", text: "Which tools belong in this category" },
      {
        type: "p",
        text: "The [Roofing Calculator](/tools/roofing-calculator) converts a building footprint and roof pitch into roof area, squares and bundles. The [Gravel Calculator](/tools/gravel-calculator) estimates stone for driveways, paths and beds in cubic yards and tons. The [Asphalt Calculator](/tools/asphalt-calculator) turns paved area and compacted thickness into tons of hot mix. The [Siding Calculator](/tools/siding-calculator) works out wall and gable area, subtracts windows and doors, and converts the result into squares and cartons. The [Cubic Feet Calculator](/tools/cubic-feet-calculator) and [Cubic Yard Calculator](/tools/cubic-yard-calculator) handle general volumes for soil, mulch, sand, concrete and anything else sold by volume.",
      },
      { type: "h3", text: "How to pick the right calculator" },
      {
        type: "p",
        text: "Start from the unit your supplier quotes. If a quarry quotes gravel by the ton, use the gravel calculator, which applies a density to convert volume into weight. If a paving contractor quotes asphalt by the ton, use the asphalt calculator, which uses the density of compacted asphalt. If you are buying bagged mulch or soil, the cubic feet calculator is usually the better fit because bags are labelled in cubic feet. For a flat slab, footing or raised bed of any material, the cubic yard calculator covers rectangles, circles and triangles.",
      },
      {
        type: "p",
        text: "If your project is a floor, wall or yard area rather than a volume, the [Square Footage Calculator](/tools/square-footage-calculator) in the unit converters category gives the area first, and you can carry that number into a material calculator.",
      },
      { type: "h3", text: "Common mistakes and tips" },
      {
        type: "ul",
        items: [
          "**Mixing inches and feet.** Depths and thicknesses are almost always given in inches, while lengths are in feet. Divide inches by 12 before multiplying. Every calculator here does this for you when you enter depth in inches.",
          "**Forgetting the waste or compaction allowance.** Gravel settles and compacts, siding is cut around corners and openings, and roofing needs starter and ridge pieces. A 5–15% allowance is common; the right figure depends on the material and the shape of the job.",
          "**Using loose thickness for asphalt.** Asphalt is ordered by its finished, compacted thickness. Loose mix is thicker before rolling.",
          "**Confusing cubic yards and tons.** They measure different things. Convert with the density of the specific material, and ask the supplier for their figure when it matters.",
          "**Rounding down.** Suppliers sell whole bags, bundles or cartons, so round quantities up.",
        ],
      },
      {
        type: "p",
        text: "For step-by-step worked examples, read our [Home & DIY material estimation guide](/guides/home-diy-material-estimation-guide) and [Concrete, gravel and asphalt project planning guide](/guides/concrete-gravel-asphalt-project-planning).",
      },
    ],
    quickPick: [
      { need: "Shingles or roofing for a pitched roof", slug: "roofing-calculator", why: "Adjusts footprint for pitch and converts to squares and bundles." },
      { need: "Gravel or crushed stone by the yard or ton", slug: "gravel-calculator", why: "Handles depth in inches, extra allowance, density and cost." },
      { need: "Asphalt for a driveway or overlay", slug: "asphalt-calculator", why: "Converts compacted thickness and area into tons." },
      { need: "Siding for exterior walls and gables", slug: "siding-calculator", why: "Subtracts openings and converts to squares and cartons." },
      { need: "Bagged mulch, soil or sand", slug: "cubic-feet-calculator", why: "Gives volume in cubic feet, the unit printed on bags." },
      { need: "Slabs, footings, beds or any bulk volume", slug: "cubic-yard-calculator", why: "Works with rectangles, circles and triangles." },
    ],
    guideSlugs: ["home-diy-material-estimation-guide", "concrete-gravel-asphalt-project-planning"],
    updatedAt: UPDATED,
  },
  {
    id: "money",
    metaTitle: "Money & Business Calculators — Margin, Markup, Fixed Deposits & Tips",
    metaDescription:
      "Free money and business calculators for profit margin, markup, fixed deposit interest and tips. Learn the difference between margin and markup and which calculator to use.",
    intro:
      "Calculators for pricing, profit, savings interest and splitting bills, with a plain-language guide to margin versus markup.",
    overview: [
      {
        type: "p",
        text: "Money questions are easy to get slightly wrong, and small mistakes in pricing or interest compound over time. The calculators in this category handle four everyday situations: working out what a fixed deposit will be worth, setting or checking a selling price, understanding profit as a share of revenue, and splitting a restaurant bill fairly.",
      },
      { type: "h3", text: "Which tools belong in this category" },
      {
        type: "p",
        text: "The [FD Calculator](/tools/fd-calculator) projects the maturity amount and interest earned on a fixed deposit for a chosen rate, term and compounding frequency. The [Margin Calculator](/tools/margin-calculator) finds gross margin from cost and price, or the price needed for a target margin. The [Markup Calculator](/tools/markup-calculator) does the same from the markup point of view, where profit is measured against cost. The [Tip Calculator](/tools/tip-calculator) works out the tip and splits the total between any number of people.",
      },
      { type: "h3", text: "Margin and markup are not the same" },
      {
        type: "p",
        text: "This is the most common source of pricing mistakes. Both describe the same profit in money, but they divide it by different numbers. Margin divides profit by the selling price; markup divides profit by the cost. An item that costs $40 and sells for $60 earns $20. That is a 33.33% margin ($20 ÷ $60) but a 50% markup ($20 ÷ $40). If a business aims for a 40% margin but applies a 40% markup instead, it prices the item at $56 instead of $66.67 and earns less than planned.",
      },
      { type: "h3", text: "How to pick the right calculator" },
      {
        type: "ul",
        items: [
          "Use the **margin calculator** when you think about profit as a percentage of sales, which is how income statements and most pricing targets are expressed.",
          "Use the **markup calculator** when you price by adding a percentage on top of cost, which is common in retail and wholesale.",
          "Use the **FD calculator** to compare deposit offers with different compounding frequencies, because the headline rate alone does not show the effective yield.",
          "Use the **percentage calculator** in the math category for discounts, tax and percentage change.",
        ],
      },
      { type: "h3", text: "Common mistakes and tips" },
      {
        type: "ul",
        items: [
          "Leaving out costs such as payment fees, packaging, shipping or marketplace commissions. Include every cost that varies with each sale.",
          "Assuming a discount reduces margin by the same number of percentage points. A 10% discount on a $100 item with $60 cost cuts margin from 40% to 33.33%.",
          "Comparing deposit rates without checking compounding frequency and whether interest is paid out or reinvested.",
          "Treating calculator results as financial advice. Rates and fees change, so confirm figures with your bank or accountant.",
        ],
      },
      {
        type: "p",
        text: "Our [margin, markup and pricing guide](/guides/margin-markup-pricing-guide) walks through the formulas with fully worked examples.",
      },
    ],
    quickPick: [
      { need: "Profit as a share of the selling price", slug: "margin-calculator", why: "Margin = (price − cost) ÷ price." },
      { need: "Price by adding a percentage to cost", slug: "markup-calculator", why: "Markup = (price − cost) ÷ cost." },
      { need: "Fixed deposit maturity and interest", slug: "fd-calculator", why: "Compound interest with your compounding frequency." },
      { need: "Tip amount and split per person", slug: "tip-calculator", why: "Tip and total divided between the group." },
      { need: "Discounts, tax or percentage change", slug: "percentage-calculator", why: "General percentage calculations." },
    ],
    guideSlugs: ["margin-markup-pricing-guide"],
    updatedAt: UPDATED,
  },
  {
    id: "converters",
    metaTitle: "Unit Converters — Length, Weight, Temperature, Distance & Area",
    metaDescription:
      "Free unit converters for cm, mm, feet, inches, meters, kg, lbs, ounces, grams, km, miles, Celsius, Fahrenheit, acres and square footage, with exact conversion factors.",
    intro:
      "Exact metric and imperial conversions for length, weight, distance, temperature and area, plus tips for avoiding unit mistakes.",
    overview: [
      {
        type: "p",
        text: "Unit conversion looks simple until a project mixes systems. A plan drawn in millimeters, materials sold in feet and inches, and a recipe written in ounces can all describe the same job. The converters in this category use the exact internationally defined factors, so results are consistent and can be checked by hand.",
      },
      { type: "h3", text: "Which tools belong in this category" },
      {
        type: "p",
        text: "For length, use [CM to Inches](/tools/cm-to-inches), [MM to Inches](/tools/mm-to-inches), [Inches to Feet](/tools/inches-to-feet) and [Feet to Meters](/tools/feet-to-meters). For weight, use [KG to LBS](/tools/kg-to-lbs), [Pounds to Ounces](/tools/pounds-to-ounces) and [Grams to Ounces](/tools/grams-to-ounces). For distance, use [KM to Miles](/tools/km-to-miles). For temperature, use [Celsius to Fahrenheit](/tools/celsius-to-fahrenheit) and [Fahrenheit to Celsius](/tools/fahrenheit-to-celsius). For area, use [Acres to Square Feet](/tools/acres-to-square-feet) and the [Square Footage Calculator](/tools/square-footage-calculator).",
      },
      { type: "h3", text: "The exact factors behind the results" },
      {
        type: "table",
        caption: "Defined conversion factors",
        headers: ["Conversion", "Exact factor"],
        rows: [
          ["Inches and centimeters", "1 in = 2.54 cm"],
          ["Inches and millimeters", "1 in = 25.4 mm"],
          ["Feet and meters", "1 ft = 0.3048 m"],
          ["Kilograms and pounds", "1 lb = 0.45359237 kg"],
          ["Grams and ounces", "1 oz = 28.349523125 g"],
          ["Pounds and ounces", "1 lb = 16 oz"],
          ["Kilometers and miles", "1 mile = 1.609344 km"],
          ["Acres and square feet", "1 acre = 43,560 sq ft"],
        ],
      },
      { type: "h3", text: "How to pick the right converter" },
      {
        type: "p",
        text: "Choose the converter that matches the units in front of you, then check the direction. Most of our converters work both ways on the same page. For compound measurements such as 5 ft 8 in, convert to inches first with the inches to feet converter, then to metric if needed. For areas, convert each length before multiplying, or convert the area afterwards using the square of the length factor: 1 m² = 10.7639 sq ft.",
      },
      { type: "h3", text: "Common mistakes and tips" },
      {
        type: "ul",
        items: [
          "**Decimal feet versus feet and inches.** 5.8 ft is 5 ft 9.6 in, not 5 ft 8 in.",
          "**Rounding too early.** Keep full precision through intermediate steps and round only the final answer.",
          "**Ounces by weight versus fluid ounces.** Weight ounces measure mass; fluid ounces measure volume. They are not interchangeable.",
          "**Temperature is not proportional.** 0 °C is 32 °F, so you cannot simply multiply by a factor.",
          "**US versus imperial gallons.** A US gallon is about 3.785 L; an imperial gallon is about 4.546 L.",
        ],
      },
      {
        type: "p",
        text: "See our [unit conversion reference](/guides/unit-conversion-reference-guide) for quick tables and worked examples.",
      },
    ],
    quickPick: [
      { need: "Centimeters or millimeters to inches", slug: "cm-to-inches", why: "Uses 1 in = 2.54 cm exactly." },
      { need: "Feet and inches to decimal feet", slug: "inches-to-feet", why: "Converts between inches, feet and feet-and-inches." },
      { need: "Feet to meters or meters to feet", slug: "feet-to-meters", why: "Uses 1 ft = 0.3048 m exactly." },
      { need: "Kilograms and pounds", slug: "kg-to-lbs", why: "Uses 1 lb = 0.45359237 kg exactly." },
      { need: "Cooking weights in grams and ounces", slug: "grams-to-ounces", why: "Uses 1 oz = 28.349523125 g." },
      { need: "Oven temperatures", slug: "fahrenheit-to-celsius", why: "Converts °F to °C with the offset formula." },
      { need: "Land area in acres", slug: "acres-to-square-feet", why: "Uses 1 acre = 43,560 sq ft." },
      { need: "Room or floor area", slug: "square-footage-calculator", why: "Area of rectangles, circles and triangles." },
    ],
    guideSlugs: ["unit-conversion-reference-guide", "home-diy-material-estimation-guide"],
    updatedAt: UPDATED,
  },
  {
    id: "math",
    metaTitle: "Math, Statistics & School Calculators — Percentages, Ratios, Statistics & GPA",
    metaDescription:
      "Free math calculators for percentages, ratios, proportions, LCM, GCF, standard deviation, mean, median, mode, slope, the Pythagorean theorem and GPA, with guidance on which to use.",
    intro:
      "Calculators for percentages, ratios, number theory, statistics, geometry and grades, with tips on choosing the right method.",
    overview: [
      {
        type: "p",
        text: "Schoolwork, spreadsheets and everyday decisions often need the same handful of mathematical operations. The calculators in this category cover percentages and proportional reasoning, factors and multiples, descriptive statistics, coordinate geometry and grade averages. Each one shows the working or the formula, so you can follow the steps rather than just copying an answer.",
      },
      { type: "h3", text: "Which tools belong in this category" },
      {
        type: "p",
        text: "For percentages and proportions, use the [Percentage Calculator](/tools/percentage-calculator), [Ratio Calculator](/tools/ratio-calculator) and [Proportion Calculator](/tools/proportion-calculator). For whole-number problems, use the [LCM Calculator](/tools/lcm-calculator) and [GCF Calculator](/tools/gcf-calculator). For data, use the [Mean, Median, Mode Calculator](/tools/mean-median-mode-calculator) and [Standard Deviation Calculator](/tools/standard-deviation-calculator). For geometry, use the [Slope Calculator](/tools/slope-calculator) and [Pythagorean Theorem Calculator](/tools/pythagorean-theorem-calculator). For school results, use the [GPA Calculator](/tools/gpa-calculator).",
      },
      { type: "h3", text: "How to pick the right calculator" },
      {
        type: "ul",
        items: [
          "If you need \"what percent of\" or a percentage increase or decrease, start with the percentage calculator.",
          "If two quantities scale together, such as recipe amounts or map distances, a ratio or proportion is the natural tool. Use the ratio calculator to simplify, and the proportion calculator to solve for a missing value.",
          "Use LCM for events that repeat on different cycles, and GCF for splitting things into equal groups.",
          "For a typical value, use mean, median and mode together: the median is more robust when a few extreme values distort the mean. Use standard deviation to describe how spread out the values are.",
          "For right triangles, such as checking a square corner or finding a diagonal, use the Pythagorean theorem calculator.",
        ],
      },
      { type: "h3", text: "Common mistakes and tips" },
      {
        type: "ul",
        items: [
          "**Percentage points versus percent.** Going from 20% to 25% is an increase of 5 percentage points, but a 25% relative increase.",
          "**Population versus sample standard deviation.** Divide by N for a whole population and by n − 1 for a sample.",
          "**Averaging averages.** A GPA is weighted by credits, so averaging course grades without credits can give the wrong result.",
          "**Slope with a zero run.** A vertical line has an undefined slope because x₂ − x₁ = 0.",
          "**Order of values.** The median depends on sorting the list first; forgetting to sort is a frequent error.",
        ],
      },
      {
        type: "p",
        text: "Percentages also appear in pricing. See the [margin, markup and pricing guide](/guides/margin-markup-pricing-guide) for how percentages apply to cost and price.",
      },
    ],
    quickPick: [
      { need: "Percent of a number or percentage change", slug: "percentage-calculator", why: "Covers the three common percentage questions." },
      { need: "Simplify or scale a ratio", slug: "ratio-calculator", why: "Reduces ratios using the greatest common factor." },
      { need: "Find a missing value in a proportion", slug: "proportion-calculator", why: "Solves A/B = C/D by cross-multiplication." },
      { need: "Common multiples or factors", slug: "lcm-calculator", why: "LCM and related factor tools for whole numbers." },
      { need: "Average, middle or most common value", slug: "mean-median-mode-calculator", why: "Shows all three measures side by side." },
      { need: "Spread of a data set", slug: "standard-deviation-calculator", why: "Population and sample standard deviation." },
      { need: "Right-triangle sides", slug: "pythagorean-theorem-calculator", why: "Finds any side from the other two." },
      { need: "Grade point average", slug: "gpa-calculator", why: "Weights grades by credits." },
    ],
    guideSlugs: ["margin-markup-pricing-guide"],
    updatedAt: UPDATED,
  },
  {
    id: "everyday",
    metaTitle: "Text, Date & Fitness Calculators — Word Count, Date Math & One-Rep Max",
    metaDescription:
      "Free everyday calculators: word counter, date calculator for days between dates and age, and one-rep max calculator. Learn which tool fits your task.",
    intro:
      "Handy calculators for writing, planning dates and tracking strength training.",
    overview: [
      {
        type: "p",
        text: "Some of the most useful tools are the ones that answer a quick everyday question: how long is this essay, how many days until a deadline, or how strong is that lift likely to be at one repetition? This category groups three calculators that do not fit neatly into money, math, units, home projects or developer work, but that people reach for often.",
      },
      { type: "h3", text: "Which tools belong in this category" },
      {
        type: "p",
        text: "The [Word Counter](/tools/word-counter) counts words, characters, sentences and paragraphs as you type, which helps with essays, articles, social posts and briefs that have length limits. The [Date Calculator](/tools/date-calculator) finds the number of days between two dates, adds or subtracts days, weeks, months or years, shows the weekday of any date, and calculates exact age. The [1RM Calculator](/tools/1rm-calculator) estimates your one-repetition maximum from a weight and the number of reps you completed.",
      },
      { type: "h3", text: "How to pick the right calculator" },
      {
        type: "ul",
        items: [
          "Use the word counter when a limit is stated in words or characters. Check which one applies, because platforms and publishers differ, and some count spaces.",
          "Use the date calculator for deadlines, notice periods, project durations and countdowns. Decide whether you need an inclusive count: the calculator returns the difference in calendar days, so add 1 if both the start and end day should be counted.",
          "Use the 1RM calculator to estimate strength without attempting a true maximum lift. It applies the Epley and Brzycki formulas, which are estimates and are most reliable at lower rep counts.",
        ],
      },
      { type: "h3", text: "Common mistakes and tips" },
      {
        type: "ul",
        items: [
          "**Hyphenated words and numbers.** Word counters usually treat hyphenated terms as one word, but rules vary between tools.",
          "**Months are not equal.** Adding one month to January 31 gives February 28 (or 29 in a leap year), not March 3.",
          "**Time zones and daylight saving.** The date calculator works with calendar dates, so clock changes do not shift day counts.",
          "**1RM estimates are not targets.** Treat them as a guide for planning training loads, and use safe technique and a spotter for heavy lifts.",
        ],
      },
      {
        type: "p",
        text: "If your writing is in Markdown, the [Markdown to HTML Converter](/tools/markdown-to-html) in the developer category can turn it into HTML, and you can paste the text into the word counter to check length.",
      },
    ],
    quickPick: [
      { need: "Words, characters, sentences or paragraphs", slug: "word-counter", why: "Live counts as you type or paste." },
      { need: "Days between dates, deadlines or age", slug: "date-calculator", why: "Calendar-day differences, date offsets and weekdays." },
      { need: "Estimated one-rep max", slug: "1rm-calculator", why: "Epley and Brzycki estimates from weight and reps." },
    ],
    guideSlugs: ["developer-data-utility-workflows"],
    updatedAt: UPDATED,
  },
  {
    id: "developer",
    metaTitle: "Developer & Data Tools — JSON, XML, SQL, CSV, Diff, Subnet & Encoding",
    metaDescription:
      "Free in-browser developer and data tools: JSON, XML and SQL formatters, XML to JSON and JSON to CSV converters, diff checker, HTML viewer, IP subnet calculator, binary and Morse translators.",
    intro:
      "Format, convert, compare and inspect code and data in your browser, with a guide to choosing the right tool for each step.",
    overview: [
      {
        type: "p",
        text: "Developers and analysts spend a surprising amount of time on small data chores: making a minified response readable, checking why a config file fails to parse, converting an export into a spreadsheet, or comparing two versions of a file. The tools in this category handle those chores directly in the browser, so you do not need to install anything or paste sensitive data into an unknown service.",
      },
      { type: "h3", text: "Which tools belong in this category" },
      {
        type: "p",
        text: "For readability, use the [JSON Formatter](/tools/json-formatter), [XML Formatter](/tools/xml-formatter) and [SQL Formatter](/tools/sql-formatter). For moving between formats, use the [XML to JSON Converter](/tools/xml-to-json-converter), [JSON to CSV Converter](/tools/json-to-csv-converter) and [Markdown to HTML Converter](/tools/markdown-to-html). For checking and previewing, use the [Diff Checker](/tools/diff-checker) and [HTML Viewer](/tools/html-viewer). For networking and encoding, use the [IP Subnet Calculator](/tools/ip-subnet-calculator), [Binary Translator](/tools/binary-translator) and [Morse Code Translator](/tools/morse-code-translator).",
      },
      { type: "h3", text: "How to pick the right tool" },
      {
        type: "ul",
        items: [
          "If a file will not load, format it first. Formatters report syntax errors with line and column numbers, which is usually the fastest way to find a missing comma, quote or closing tag.",
          "If you need the same data in another system, convert it. XML to JSON suits APIs and modern tooling; JSON to CSV suits spreadsheets and quick analysis.",
          "If something changed and you do not know what, paste both versions into the diff checker.",
          "If you are working with networks, the subnet calculator shows the network address, broadcast address, mask and usable host count for a CIDR prefix.",
          "If you are learning how text is represented, the binary translator shows characters as binary, and the Morse code translator shows text as dots and dashes.",
        ],
      },
      { type: "h3", text: "Common mistakes and tips" },
      {
        type: "ul",
        items: [
          "**Trailing commas and comments.** Standard JSON allows neither, even though JavaScript does.",
          "**Smart quotes.** Text copied from documents can contain curly quotes, which are not valid JSON string delimiters.",
          "**CSV and nested data.** CSV is flat, so nested objects and arrays need to be flattened or kept as text.",
          "**Usable hosts.** A subnet has 2^(32 − prefix) addresses, but the network and broadcast addresses are not usable hosts, so a /24 has 254 usable hosts.",
          "**Sensitive data.** Even though these tools run in your browser, avoid pasting secrets such as passwords or API keys into any web page unnecessarily.",
        ],
      },
      {
        type: "p",
        text: "Our [developer and data utility workflows guide](/guides/developer-data-utility-workflows) shows how to combine these tools for common tasks.",
      },
    ],
    quickPick: [
      { need: "Pretty-print or validate JSON", slug: "json-formatter", why: "Formats, minifies and reports errors with positions." },
      { need: "Pretty-print or validate XML", slug: "xml-formatter", why: "Keeps comments and CDATA while formatting." },
      { need: "Readable SQL queries", slug: "sql-formatter", why: "Lays out queries with consistent indentation." },
      { need: "XML for an API or JSON tool", slug: "xml-to-json-converter", why: "Converts XML documents to JSON." },
      { need: "JSON for a spreadsheet", slug: "json-to-csv-converter", why: "Turns arrays of objects into CSV rows." },
      { need: "Compare two texts", slug: "diff-checker", why: "Highlights added and removed lines." },
      { need: "Network, broadcast and host counts", slug: "ip-subnet-calculator", why: "Calculates subnet details from IP and prefix." },
      { need: "Text and binary", slug: "binary-translator", why: "Encodes and decodes binary text." },
    ],
    guideSlugs: ["developer-data-utility-workflows"],
    updatedAt: UPDATED,
  },
];

export function getCategoryHub(id: string): CategoryHub | undefined {
  return categoryHubs.find((h) => h.id === id);
}
