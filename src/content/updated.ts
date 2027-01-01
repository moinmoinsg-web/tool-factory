/**
 * Dates shown as "Last updated" on tool pages.
 * Taken from the repository history: the date each tool was published, or
 * November 30, 2026 for tools that existed when in-depth guides were added to
 * every tool page (commit 41b536f).
 */
export const SITE_CONTENT_UPDATED = "2026-12-27";

const GUIDES_ADDED = "2026-11-30";

const toolPublished: Record<string, string> = {
  "word-counter": "2026-10-25",
  "fd-calculator": "2026-10-26",
  "json-formatter": "2026-10-27",
  "xml-to-json-converter": "2026-10-28",
  "json-to-csv-converter": "2026-10-29",
  "xml-formatter": "2026-10-30",
  "percentage-calculator": "2026-11-02",
  "margin-calculator": "2026-11-03",
  "gpa-calculator": "2026-11-04",
  "date-calculator": "2026-11-05",
  "cm-to-inches": "2026-11-06",
  "kg-to-lbs": "2026-11-09",
  "km-to-miles": "2026-11-10",
  "celsius-to-fahrenheit": "2026-11-11",
  "fahrenheit-to-celsius": "2026-11-12",
  "acres-to-square-feet": "2026-11-13",
  "pounds-to-ounces": "2026-11-16",
  "1rm-calculator": "2026-11-17",
  "sql-formatter": "2026-11-18",
  "markup-calculator": "2026-11-19",
  "diff-checker": "2026-11-20",
  "html-viewer": "2026-11-23",
  "ip-subnet-calculator": "2026-11-24",
  "standard-deviation-calculator": "2026-11-25",
  "tip-calculator": "2026-11-26",
  "binary-translator": "2026-11-27",
  "ratio-calculator": "2026-11-30",
  "lcm-calculator": "2026-12-01",
  "gcf-calculator": "2026-12-02",
  "proportion-calculator": "2026-12-03",
  "mean-median-mode-calculator": "2026-12-04",
  "markdown-to-html": "2026-12-07",
  "slope-calculator": "2026-12-08",
  "pythagorean-theorem-calculator": "2026-12-09",
  "square-footage-calculator": "2026-12-10",
  "roofing-calculator": "2026-12-11",
  "gravel-calculator": "2026-12-14",
  "cubic-feet-calculator": "2026-12-15",
  "cubic-yard-calculator": "2026-12-16",
  "asphalt-calculator": "2026-12-17",
  "siding-calculator": "2026-12-18",
  "mm-to-inches": "2026-12-21",
  "feet-to-meters": "2026-12-22",
  "grams-to-ounces": "2026-12-23",
  "morse-code-translator": "2026-12-24",
  "inches-to-feet": "2026-12-25",
  "time-card-calculator": "2026-12-28",
  "amortization-calculator": "2026-12-29",
  "deck-calculator": "2026-12-30",
  "fence-calculator": "2026-12-31",
  "tile-calculator": "2027-01-01",
};

export function getToolUpdatedDate(slug: string): string {
  const published = toolPublished[slug];
  if (!published) return GUIDES_ADDED;
  return published < GUIDES_ADDED ? GUIDES_ADDED : published;
}
