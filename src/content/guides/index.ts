import { calculatorGuides } from "./calculators";
import { converterGuides } from "./converters";
import { developerGuides } from "./developer";
import { overviews } from "./overviews";
import type { ToolGuide } from "./types";

export type { ToolGuide, GuideExample } from "./types";

const guides: Record<string, ToolGuide> = {
  ...calculatorGuides,
  ...converterGuides,
  ...developerGuides,
};

/** Long-form "how to use / example / method / tips" content shown below each tool. */
export function getToolGuide(slug: string): ToolGuide | undefined {
  const guide = guides[slug];
  if (!guide) return undefined;
  return { overview: overviews[slug], ...guide };
}

export function listGuideSlugs(): string[] {
  return Object.keys(guides);
}
