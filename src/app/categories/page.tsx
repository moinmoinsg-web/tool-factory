import type { Metadata } from "next";
import Link from "next/link";
import { LastUpdated } from "@/components/Editorial";
import { categories } from "@/content/categories";
import { categoryHubs } from "@/content/category-hubs";
import { editorialGuides } from "@/content/editorial-guides";
import { getAllTools } from "@/content/tools";
import { SITE_NAME, getSiteUrl } from "@/lib/site";

const UPDATED = "2026-12-27";

export const metadata: Metadata = {
  title: "Tool Categories — Calculators, Converters & Developer Tools",
  description: `Browse ${SITE_NAME} tools by category: money and business, math, unit converters, Home & DIY, everyday tools, and developer and data tools, each with a guide to choosing the right tool.`,
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  const base = getSiteUrl();
  const tools = getAllTools();
  const bySlug = new Map(tools.map((t) => [t.slug, t]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Tool Categories",
        url: `${base}/categories`,
        dateModified: UPDATED,
        hasPart: categories.map((c) => ({
          "@type": "CollectionPage",
          name: c.name,
          url: `${base}/categories/${c.id}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Categories", item: `${base}/categories` },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-800 dark:hover:text-zinc-200">
          Home
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-zinc-800 dark:text-zinc-200">Categories</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          Tool categories
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Our {tools.length} free tools are grouped into {categories.length} categories.
          Each category page explains what the tools are for, how to choose the right
          one for your task, and the mistakes people most often make.
        </p>
        <LastUpdated date={UPDATED} className="mt-3" />
      </header>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((c) => {
          const hub = categoryHubs.find((h) => h.id === c.id);
          const count = c.slugs.filter((s) => bySlug.has(s)).length;
          return (
            <li key={c.id}>
              <Link
                href={`/categories/${c.id}`}
                className="block h-full rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{c.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {hub?.intro ?? c.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-zinc-900 dark:text-zinc-200">
                  {count} tools · View category →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="mt-14 max-w-3xl" aria-labelledby="guides-heading">
        <h2 id="guides-heading" className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          In-depth guides
        </h2>
        <p className="mt-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Our editorial guides explain the methods behind the calculators with worked examples.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base text-zinc-700 dark:text-zinc-300">
          {editorialGuides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-600"
              >
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
