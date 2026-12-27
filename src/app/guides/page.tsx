import type { Metadata } from "next";
import Link from "next/link";
import { LastUpdated } from "@/components/Editorial";
import { categories } from "@/content/categories";
import { editorialGuides } from "@/content/editorial-guides";
import { SITE_NAME, getSiteUrl } from "@/lib/site";

const UPDATED = "2026-12-27";

export const metadata: Metadata = {
  title: "Guides — Practical Guides to Calculators, Materials, Pricing & Conversions",
  description: `In-depth ${SITE_NAME} guides on material estimation, margin and markup pricing, unit conversion, project planning and developer data workflows, with verified worked examples.`,
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  const base = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Guides",
        url: base + "/guides",
        dateModified: UPDATED,
        hasPart: editorialGuides.map((g) => ({
          "@type": "Article",
          headline: g.title,
          url: base + "/guides/" + g.slug,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Guides", item: base + "/guides" },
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
        <span className="text-zinc-800 dark:text-zinc-200">Guides</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          Guides
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Practical, in-depth guides that explain the methods behind our calculators and
          converters. Each guide includes formulas, worked examples with checked numbers,
          and links to the tools that do the calculation for you.
        </p>
        <LastUpdated date={UPDATED} className="mt-3" />
      </header>

      <ul className="mt-10 space-y-4">
        {editorialGuides.map((g) => (
          <li key={g.slug}>
            <Link
              href={"/guides/" + g.slug}
              className="block rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {g.categoryIds
                  .map((id) => categories.find((c) => c.id === id)?.name)
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{g.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{g.summary}</p>
              <span className="mt-4 inline-block text-sm font-medium text-zinc-900 dark:text-zinc-200">
                Read guide →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm text-zinc-600 dark:text-zinc-400">
        Looking for a specific calculator? Browse{" "}
        <Link href="/categories" className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100">
          tools by category
        </Link>
        .
      </p>
    </main>
  );
}
