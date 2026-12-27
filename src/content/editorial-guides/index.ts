import { concreteGravelAsphaltGuide } from "./concrete-gravel-asphalt-project-planning";
import { developerDataWorkflowsGuide } from "./developer-data-utility-workflows";
import { homeDiyMaterialEstimationGuide } from "./home-diy-material-estimation-guide";
import { marginMarkupPricingGuide } from "./margin-markup-pricing-guide";
import type { EditorialGuide } from "./types";
import { unitConversionReferenceGuide } from "./unit-conversion-reference-guide";

export type { EditorialGuide } from "./types";

/** Standalone long-form editorial guides published under /guides. */
export const editorialGuides: EditorialGuide[] = [
  homeDiyMaterialEstimationGuide,
  concreteGravelAsphaltGuide,
  marginMarkupPricingGuide,
  unitConversionReferenceGuide,
  developerDataWorkflowsGuide,
];

export function getEditorialGuide(slug: string): EditorialGuide | undefined {
  return editorialGuides.find((g) => g.slug === slug);
}

export function getEditorialGuidesForCategory(categoryId: string): EditorialGuide[] {
  return editorialGuides.filter((g) => g.categoryIds.includes(categoryId));
}
