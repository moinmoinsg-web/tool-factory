import type { ToolDefinition } from "@/content/tools";

export type ToolCategory = {
  id: string;
  name: string;
  description: string;
  slugs: string[];
};

/**
 * Home-page and related-tool grouping. New tools should be added to a category;
 * any slug not listed falls into "More tools".
 */
export const categories: ToolCategory[] = [
  {
    id: "money",
    name: "Money & business",
    description: "Interest, loan amortization, pricing, profit, time cards and everyday money calculations.",
    slugs: ["fd-calculator", "margin-calculator", "markup-calculator", "tip-calculator", "time-card-calculator", "amortization-calculator"],
  },
  {
    id: "math",
    name: "Math, statistics & school",
    description: "Percentages, ratios, statistics and grade calculations.",
    slugs: ["percentage-calculator", "ratio-calculator", "proportion-calculator", "lcm-calculator", "gcf-calculator", "standard-deviation-calculator", "mean-median-mode-calculator", "slope-calculator", "pythagorean-theorem-calculator", "gpa-calculator"],
  },
  {
    id: "converters",
    name: "Unit converters",
    description: "Length, weight, distance, temperature, area and square footage.",
    slugs: [
      "cm-to-inches",
      "mm-to-inches",
      "feet-to-meters",
      "kg-to-lbs",
      "pounds-to-ounces",
      "grams-to-ounces",
      "inches-to-feet",
      "km-to-miles",
      "celsius-to-fahrenheit",
      "fahrenheit-to-celsius",
      "acres-to-square-feet",
      "square-footage-calculator",
    ],
  },
  {
    id: "home",
    name: "Home & DIY",
    description: "Roofing, decking, fencing, tile, gravel, cubic feet, cubic yards, asphalt, siding and home-improvement material estimates.",
    slugs: ["roofing-calculator", "gravel-calculator", "cubic-feet-calculator", "cubic-yard-calculator", "asphalt-calculator", "siding-calculator", "deck-calculator", "fence-calculator", "tile-calculator"],
  },
  {
    id: "everyday",
    name: "Text, dates & fitness",
    description: "Word counts, date math and training calculators.",
    slugs: ["word-counter", "date-calculator", "1rm-calculator"],
  },
  {
    id: "developer",
    name: "Developer & data tools",
    description: "Format, convert, compare and inspect code and data.",
    slugs: [
      "json-formatter",
      "xml-formatter",
      "sql-formatter",
      "xml-to-json-converter",
      "json-to-csv-converter",
      "diff-checker",
      "html-viewer",
      "ip-subnet-calculator",
      "binary-translator",
      "morse-code-translator",
      "markdown-to-html",
    ],
  },
];

const OTHER: Omit<ToolCategory, "slugs"> = {
  id: "more",
  name: "More tools",
  description: "Other free utilities.",
};

export function getCategoryForSlug(slug: string): ToolCategory | undefined {
  return categories.find((c) => c.slugs.includes(slug));
}

/** Groups tools by category, in category order; unlisted tools go to "More tools". */
export function groupToolsByCategory(
  tools: ToolDefinition[],
): { category: Omit<ToolCategory, "slugs">; tools: ToolDefinition[] }[] {
  const bySlug = new Map(tools.map((t) => [t.slug, t]));
  const used = new Set<string>();
  const groups: { category: Omit<ToolCategory, "slugs">; tools: ToolDefinition[] }[] = categories
    .map((c) => {
      const list = c.slugs
        .map((s) => bySlug.get(s))
        .filter((t): t is ToolDefinition => Boolean(t));
      list.forEach((t) => used.add(t.slug));
      return { category: c, tools: list };
    })
    .filter((g) => g.tools.length > 0);
  const rest = tools.filter((t) => !used.has(t.slug));
  if (rest.length > 0) groups.push({ category: OTHER, tools: rest });
  return groups;
}
