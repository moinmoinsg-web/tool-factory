import type { Metadata } from "next";
import Link from "next/link";
import { LastUpdated } from "@/components/Editorial";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME}: free in-browser utility tools with no signup, run by an independent operator in Singapore, and our editorial and formula verification standards.`,
  alternates: { canonical: "/about" },
};

const h2 = "pt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50";
const h3 = "pt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100";
const link = "font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
        About {SITE_NAME}
      </h1>
      <LastUpdated date="2026-12-27" className="mt-3" />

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
        <h2 className={h2}>What you will find here</h2>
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
            <strong className="text-zinc-800 dark:text-zinc-200">Home &amp; DIY estimators</strong>{" "}
            for roofing, gravel, asphalt, siding and general volumes in cubic
            feet and cubic yards.
          </li>
          <li>
            <strong className="text-zinc-800 dark:text-zinc-200">Developer and data tools</strong>{" "}
            for formatting JSON, XML and SQL, converting between formats,
            comparing text and calculating subnets.
          </li>
          <li>
            <strong className="text-zinc-800 dark:text-zinc-200">Guides</strong>{" "}
            that explain the methods behind the tools in depth, with worked
            examples. Start at the{" "}
            <Link href="/guides" className={link}>
              guides page
            </Link>{" "}
            or browse{" "}
            <Link href="/categories" className={link}>
              tools by category
            </Link>
            .
          </li>
        </ul>

        <h2 className={h2}>How we build and check each tool</h2>
        <p>
          Every tool page explains how to use the tool, walks through at
          least one worked example with real numbers, and describes the
          formula or method behind the result in plain language. The examples
          are calculated and checked before a page goes live, and each page
          answers common questions in a short FAQ.
        </p>

        <h2 id="editorial-standards" className={h2}>
          Editorial &amp; formula verification standards
        </h2>
        <p>
          People use calculators to make decisions about materials, money,
          grades and data, so we hold our pages to a consistent standard.
          This section explains how tools and content are built, checked and
          kept up to date.
        </p>

        <h3 className={h3}>How calculators are built</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Each calculator runs entirely in your browser using standard
            JavaScript arithmetic. Nothing you type is sent to our servers to
            produce a result.
          </li>
          <li>
            Inputs are validated. Impossible or incomplete values, such as a
            negative length or a missing field, show a clear message instead
            of a misleading number.
          </li>
          <li>
            Units are labelled on every input, and calculators convert units
            internally where needed, for example turning a depth in inches
            into feet before calculating a volume.
          </li>
          <li>
            Where a value varies in practice, such as the density of gravel or
            asphalt, the tool shows the typical value it uses and lets you
            change it.
          </li>
        </ul>

        <h3 className={h3}>How formulas are checked</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Formulas are taken from standard, widely published definitions:
            exact international conversion factors (for example 1 inch =
            2.54 cm and 1 pound = 0.45359237 kg), standard geometry and
            compound interest formulas, and accepted statistical definitions
            such as population and sample standard deviation.
          </li>
          <li>
            Each formula is written out on the tool page in plain language so
            readers can follow and reproduce the calculation by hand.
          </li>
          <li>
            Worked examples are recalculated independently, often with a
            separate calculation tool or script, and compared with the
            calculator&apos;s output before publishing.
          </li>
          <li>
            Edge cases are tested, such as zero values, very large numbers,
            leap years in date calculations, and rounding at boundaries such
            as whole bags, bundles or cartons.
          </li>
        </ul>

        <h3 className={h3}>How content is written and curated</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Tool explanations, category overviews and guides are written to be
            genuinely useful: they explain when to use a method, show the
            steps, and point out common mistakes.
          </li>
          <li>
            Guides link only to tools that exist on this site, and examples in
            guides use the same formulas and typical values as the related
            calculators.
          </li>
          <li>
            We avoid presenting estimates as guarantees. Typical allowances,
            densities and rules of thumb are described as typical, and we
            encourage checking supplier specifications for important projects.
          </li>
          <li>
            Content is reviewed for clarity and accuracy before it is
            published, and pages show a visible &quot;Last updated&quot; date.
          </li>
        </ul>

        <h3 className={h3}>How pages are updated</h3>
        <p>
          We update pages when a formula, example or explanation needs a
          correction, when a tool gains features, or when guidance changes.
          The &quot;Last updated&quot; date on each tool, category, guide and
          information page shows when its content was last published or
          revised.
        </p>

        <h3 className={h3}>Reporting an issue</h3>
        <p>
          If you find an incorrect result, a broken example, a typo or an
          unclear explanation, please email{" "}
          <a href="mailto:f1zxh9jn@mail.grokbot.com" className={link}>
            f1zxh9jn@mail.grokbot.com
          </a>{" "}
          with the page address and the values you entered. Including the
          result you expected, and why, helps us check and fix the issue
          quickly.
        </p>

        <p>
          We aim for accuracy, but results are estimates for general
          information. For anything important, such as money, health, grades
          or legal deadlines, please double-check the figures. Our{" "}
          <Link href="/terms" className={link}>
            terms of use
          </Link>{" "}
          explain this in more detail.
        </p>

        <p>
          Questions, feedback, or corrections are welcome. Reach us at{" "}
          <a href="mailto:f1zxh9jn@mail.grokbot.com" className={link}>
            f1zxh9jn@mail.grokbot.com
          </a>
          , or see the{" "}
          <Link href="/contact" className={link}>
            contact page
          </Link>{" "}
          for more detail. You can also read our{" "}
          <Link href="/privacy" className={link}>
            privacy policy
          </Link>
          .
        </p>
      </div>

      <p className="mt-10 text-sm text-zinc-500 dark:text-zinc-400">
        <Link href="/" className={link}>
          ← Back to all tools
        </Link>
      </p>
    </main>
  );
}
