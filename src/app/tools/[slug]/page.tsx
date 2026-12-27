import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LastUpdated } from "@/components/Editorial";
import { FaqSection } from "@/components/FaqSection";
import { ToolGuide } from "@/components/ToolGuide";
import { ToolShell } from "@/components/ToolShell";
import { getCategoryForSlug } from "@/content/categories";
import { getEditorialGuidesForCategory } from "@/content/editorial-guides";
import { getToolGuide } from "@/content/guides";
import { getToolUpdatedDate } from "@/content/updated";
import {
  getAllTools,
  getRelatedTools,
  getToolBySlug,
} from "@/content/tools";
import { SITE_NAME } from "@/lib/site";

export async function generateStaticParams() {
  return getAllTools().map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Tool not found" };
  }

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      type: "website",
    },
  };
}

export default async function ToolPage({
  params,
}: PageProps<"/tools/[slug]">) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const related = getRelatedTools(tool);
  const guide = getToolGuide(tool.slug);
  const category = getCategoryForSlug(tool.slug);
  const categoryGuides = category ? getEditorialGuidesForCategory(category.id) : [];

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <nav className="text-sm text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-800 dark:hover:text-zinc-200">
          Home
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        {category && (
          <>
            <Link
              href={`/categories/${category.id}`}
              className="hover:text-zinc-800 dark:hover:text-zinc-200"
            >
              {category.name}
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
          </>
        )}
        <span className="text-zinc-800 dark:text-zinc-200">{tool.title}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {tool.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tool.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {category && (
            <Link
              href={`/categories/${category.id}`}
              className="inline-flex rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600"
            >
              {category.name}
            </Link>
          )}
          <LastUpdated date={getToolUpdatedDate(tool.slug)} />
        </div>
      </header>

      <section className="mt-8" aria-label="Tool">
        <ToolShell tool={tool} />
      </section>

      {guide && <ToolGuide title={tool.title} guide={guide} />}

      <FaqSection items={tool.faq} />

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Related tools
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/tools/${item.slug}`}
                  className="inline-flex rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {category && categoryGuides.length > 0 && (
        <section className="mt-12 max-w-3xl" aria-labelledby="tool-guides-heading">
          <h2
            id="tool-guides-heading"
            className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Related guides
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-base text-zinc-700 dark:text-zinc-300">
            {categoryGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-600"
                >
                  {g.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/categories/${category.id}`}
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-600"
              >
                More {category.name} tools and guidance
              </Link>
            </li>
          </ul>
        </section>
      )}

      <p className="mt-12 text-sm text-zinc-500 dark:text-zinc-400">
        <Link
          href="/"
          className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
        >
          ← Back to all {SITE_NAME} tools
        </Link>
      </p>
    </main>
  );
}
