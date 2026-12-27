import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks, LastUpdated, blocksText, countWords } from "@/components/Editorial";
import { categories } from "@/content/categories";
import { editorialGuides, getEditorialGuide } from "@/content/editorial-guides";
import { getToolBySlug } from "@/content/tools";
import { SITE_NAME, getSiteUrl } from "@/lib/site";


export function generateStaticParams() {
  return editorialGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getEditorialGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: "/guides/" + guide.slug },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  };
}

export default async function GuidePage({
  params,
}: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getEditorialGuide(slug);
  if (!guide) notFound();

  const base = getSiteUrl();
  const url = base + "/guides/" + guide.slug;
  const relatedTools = guide.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const relatedCategories = guide.categoryIds
    .map((id) => categories.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const otherGuides = editorialGuides.filter((g) => g.slug !== guide.slug);
  const words = countWords(
    blocksText(guide.intro) +
      " " +
      guide.sections.map((s) => s.heading + " " + blocksText(s.blocks)).join(" "),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        url,
        mainEntityOfPage: url,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        wordCount: words,
        inLanguage: "en",
        author: { "@type": "Organization", name: SITE_NAME, url: base },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: base,
          logo: { "@type": "ImageObject", url: base + "/logo-512.png" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Guides", item: base + "/guides" },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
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
        <Link href="/guides" className="hover:text-zinc-800 dark:hover:text-zinc-200">
          Guides
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-zinc-800 dark:text-zinc-200">{guide.title}</span>
      </nav>

      <article className="mt-6 max-w-3xl">
        <header>
          {relatedCategories.length > 0 && (
            <p className="flex flex-wrap gap-2">
              {relatedCategories.map((c) => (
                <Link
                  key={c.id}
                  href={"/categories/" + c.id}
                  className="inline-flex rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {c.name}
                </Link>
              ))}
            </p>
          )}
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {guide.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {guide.summary}
          </p>
          <LastUpdated date={guide.updatedAt} className="mt-3" />
        </header>

        <div className="mt-8">
          <Blocks blocks={guide.intro} />
        </div>

        <nav
          aria-labelledby="toc-heading"
          className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
        >
          <h2 id="toc-heading" className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Contents
          </h2>
          <ol className="mt-3 space-y-1.5 text-sm">
            {guide.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={"#" + s.id}
                  className="text-zinc-700 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-12">
          {guide.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2
                id={s.id}
                className="scroll-mt-20 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
              >
                {s.heading}
              </h2>
              <div className="mt-4">
                <Blocks blocks={s.blocks} />
              </div>
            </section>
          ))}
        </div>

        <p className="mt-10 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          Results and examples are provided for general information. Double-check important
          figures before relying on them. Spotted an error? Email{" "}
          <a href="mailto:f1zxh9jn@mail.grokbot.com" className="underline underline-offset-4">
            f1zxh9jn@mail.grokbot.com
          </a>
          .
        </p>
      </article>

      {relatedTools.length > 0 && (
        <section className="mt-12" aria-labelledby="guide-tools-heading">
          <h2 id="guide-tools-heading" className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Tools used in this guide
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {relatedTools.map((t) => (
              <li key={t.slug}>
                <Link
                  href={"/tools/" + t.slug}
                  className="inline-flex rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
                >
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 max-w-3xl" aria-labelledby="more-guides-heading">
        <h2 id="more-guides-heading" className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          More guides
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base text-zinc-700 dark:text-zinc-300">
          {otherGuides.map((g) => (
            <li key={g.slug}>
              <Link
                href={"/guides/" + g.slug}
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
