import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME}: free in-browser utility tools with no signup, run by an independent operator in Singapore.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
        About {SITE_NAME}
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        <p>
          {SITE_NAME} builds simple, free online utility tools that run
          entirely in your browser. Our goal is to give writers, students,
          developers, and everyday users reliable helpers—word counters,
          formatters, calculators, and more—without forcing an account or a
          download.
        </p>
        <p>
          Each tool is designed to be fast and self-contained. When you open a
          page, your input stays on your device for the work that tool does.
          We publish new tools regularly and keep the interface uncluttered so
          you can get an answer and move on.
        </p>
        <p>
          {SITE_NAME} is operated independently from Singapore. We are not a
          large platform; we are a focused site that prefers useful pages over
          growth hacks. Advertising (when approved) helps cover hosting and
          development so the tools can stay free to use.
        </p>
        <h2 className="pt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          What you will find here
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-zinc-800 dark:text-zinc-200">Calculators</strong>{" "}
            for money, math, school and fitness, such as percentages,
            margins, fixed deposits, GPA, tips and one-rep max.
          </li>
          <li>
            <strong className="text-zinc-800 dark:text-zinc-200">Unit converters</strong>{" "}
            for length, weight, distance, temperature and area, built on the
            exact international conversion factors.
          </li>
          <li>
            <strong className="text-zinc-800 dark:text-zinc-200">Developer and data tools</strong>{" "}
            for formatting JSON, XML and SQL, converting between formats,
            comparing text and calculating subnets.
          </li>
        </ul>

        <h2 className="pt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          How we build and check each tool
        </h2>
        <p>
          Every tool page explains how to use the tool, walks through at
          least one worked example with real numbers, and describes the
          formula or method behind the result in plain language. The examples
          are calculated and checked before a page goes live, and each page
          answers common questions in a short FAQ.
        </p>
        <p>
          We aim for accuracy, but results are estimates for general
          information. For anything important, such as money, health, grades
          or legal deadlines, please double-check the figures. Our{" "}
          <Link
            href="/terms"
            className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            terms of use
          </Link>{" "}
          explain this in more detail. If you spot a mistake, tell us and we
          will fix it.
        </p>

        <p>
          Questions, feedback, or corrections are welcome. Reach us at{" "}
          <a
            href="mailto:f1zxh9jn@mail.grokbot.com"
            className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            f1zxh9jn@mail.grokbot.com
          </a>
          , or see the{" "}
          <Link
            href="/contact"
            className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            contact page
          </Link>{" "}
          for more detail. You can also read our{" "}
          <Link
            href="/privacy"
            className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            privacy policy
          </Link>
          .
        </p>
      </div>

      <p className="mt-10 text-sm text-zinc-500 dark:text-zinc-400">
        <Link
          href="/"
          className="font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
        >
          ← Back to all tools
        </Link>
      </p>
    </main>
  );
}
