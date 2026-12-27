import type { ContentBlock, ContentSection } from "@/components/Editorial";

export type EditorialGuide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** One or two sentence summary shown under the title and on the guides index. */
  summary: string;
  /** Category ids from src/content/categories.ts that this guide relates to. */
  categoryIds: string[];
  /** Tool slugs from src/content/tools that this guide links to. */
  relatedToolSlugs: string[];
  intro: ContentBlock[];
  sections: ContentSection[];
  publishedAt: string;
  updatedAt: string;
};
