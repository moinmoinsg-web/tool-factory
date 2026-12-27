import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks, LastUpdated } from "@/components/Editorial";
import { categories } from "@/content/categories";
import { getCategoryHub } from "@/content/category-hubs";
import { getEditorialGuide } from "@/content/editorial-guides";
import { getToolBySlug } from "@/content/tools";
import { getSiteUrl } from "@/lib/site";


export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.id === slug);
  const hub = getCategoryHub(slug);
  if (!category || !hub) return { title: "Category not found" };
  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    alternates: { canonical: "/categories/" + category.id },
    openGraph: {
      title: hub.metaTitle,
      description: hub.metaDescription,
      type: "website",
    },
  };
}

const linkCls =
  "font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-600";

export default async function CategoryPage({
  params,
}: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = categories.find((c) => c.id === slug);
  const hub = getCategoryHub(slug);
  if (!category || !hub) notFound();

  const base = getSiteUrl();
  const tools = category.slugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const guides = hub.guideSlugs
    .map((g) => getEditorialGuide(g))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const url = base + "/categories/" + category.id;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: category.name + " tools",
        description: hub.metaDescription,
        url,
        dateModified: hub.updatedAt,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: tools.length,
          itemListElement: tools.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.title,
            url: base + "/tools/" + t.slug,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Categories", item: base + "/categories" },
          { "@type": "ListItem", position: 3, name: category.name, item: url },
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
        <Link href="/categories" className="hover:text-zinc-800 dark:hover:text-zinc-200">
          Categories
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-zinc-800 dark:text-zinc-200">{category.name}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {category.name} tools
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {hub.intro}
        </p>
        <LastUpdated date={hub.updatedAt} className="mt-3" />
      </header>

      <article className="mt-8 max-w-3xl">
        <Blocks blocks={hub.overview} />
      </article>

      <section className="mt-12" aria-labelledby="quick-pick-heading">
        <h2
          id="quick-pick-heading"
          className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Quick-pick guide
        </h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900">
              <tr>
                <th scope="col" className="border-b border-zinc-200 px-4 py-2 font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-50">
                  If you need to…
                </th>
                <th scope="col" className="border-b border-zinc-200 px-4 py-2 font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-50">
                  Use
                </th>
                <th scope="col" className="border-b border-zinc-200 px-4 py-2 font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-50">
                  Why
                </th>
              </tr>
            </thead>
            <tbody>
              {hub.quickPick.map((row) => {
                const tool = getToolBySlug(row.slug);
                if (!tool) return null;
                return (
                  <tr key={row.need} className="border-b border-zinc-100 last:border-0 dark:border-zinc-900">
                    <td className="px-4 py-2 align-top text-zinc-700 dark:text-zinc-300">{row.need}</td>
                    <td className="px-4 py-2 align-top">
                      <Link href={"/tools/" + tool.slug} className={linkCls}>
                        {tool.title}
                      </Link>
                    </td>
                    <td className="px-4 py-2 align-top text-zinc-700 dark:text-zinc-300">{row.why}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="category-tools-heading">
        <h2
          id="category-tools-heading"
          className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          All {category.name} tools ({tools.length})
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={"/tools/" + tool.slug}
                className="block h-full rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{tool.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {tool.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-zinc-900 dark:text-zinc-200">
                  Open tool →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {guides.length > 0 && (
        <section className="mt-12 max-w-3xl" aria-labelledby="category-guides-heading">
          <h2
            id="category-guides-heading"
            className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Related guides
          </h2>
          <ul className="mt-4 space-y-4">
            {guides.map((g) => (
              <li key={g.slug} className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                <Link href={"/guides/" + g.slug} className="text-base font-semibold text-zinc-900 hover:underline dark:text-zinc-50">
                  {g.title}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{g.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12" aria-labelledby="other-categories-heading">
        <h2
          id="other-categories-heading"
          className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Other categories
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {categories
            .filter((c) => c.id !== category.id)
            .map((c) => (
              <li key={c.id}>
                <Link
                  href={"/categories/" + c.id}
                  className="inline-flex rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
                >
                  {c.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <p className="mt-12 text-sm text-zinc-500 dark:text-zinc-400">
        <Link href="/categories" className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200">
          ← All categories
        </Link>
      </p>
    </main>
  );
}
