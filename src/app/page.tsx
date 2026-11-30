import type { Metadata } from "next";
import Link from "next/link";
import { AdUnit } from "@/components/AdSense";
import { groupToolsByCategory } from "@/content/categories";
import { getAllTools } from "@/content/tools";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const tools = getAllTools();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Free utility tools
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {SITE_NAME}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {SITE_NAME} is a collection of free online utility tools for writers,
          students, developers, and anyone who needs a quick calculation or
          text transform without installing software.
        </p>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Every tool runs in your browser. We do not ask you to create an
          account, upload files to our servers, or share personal data to get
          started. Open a tool, paste or type your input, and get results
          instantly on the same page.
        </p>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          New tools publish regularly. Browse the full list below, or jump
          straight to a specific calculator or formatter when you know what
          you need.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="tools-heading">
        <h2
          id="tools-heading"
          className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          All tools
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {tools.length} free tools, grouped by what they help you do.
        </p>
        {tools.length === 0 ? (
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            No tools yet. Check back soon.
          </p>
        ) : (
          <div className="mt-8 space-y-10">
            {groupToolsByCategory(tools).map(({ category, tools: group }) => (
              <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                <h3
                  id={`cat-${category.id}`}
                  className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
                >
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {category.description}
                </p>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {group.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="block h-full rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
                      >
                        <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                          {tool.title}
                        </h4>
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
            ))}
          </div>
        )}
      </section>

      <div className="mt-12">
        <AdUnit className="w-full" slot="1111111111" />
      </div>
    </main>
  );
}
