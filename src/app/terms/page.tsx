import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${SITE_NAME}: free online tools provided as-is, with results that are estimates and should be verified for important decisions.`,
  alternates: { canonical: "/terms" },
};

const link =
  "font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200";
const h2 =
  "pt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50";

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        Last updated: November 30, 2026
      </p>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        <p>
          These terms apply to your use of {SITE_NAME} and every tool on this
          website. By using the site, you agree to them. If you do not agree,
          please do not use the site.
        </p>

        <h2 className={h2}>Free tools, provided as-is</h2>
        <p>
          {SITE_NAME} offers free calculators, converters, formatters and
          other utilities. They are provided &quot;as is&quot; and &quot;as
          available&quot;, without warranties of any kind, express or
          implied, including fitness for a particular purpose. We may change,
          add or remove tools at any time.
        </p>

        <h2 className={h2}>Results are estimates</h2>
        <p>
          We work hard to make every tool accurate, and each page explains the
          formula or method it uses. Even so, results are estimates for
          general information only. They can be affected by rounding, by the
          assumptions a formula makes, by the data you enter, and by rules
          that differ between banks, schools, countries and organizations.
        </p>
        <p>
          <strong className="text-zinc-800 dark:text-zinc-200">
            Always verify results before relying on them for important
            decisions.
          </strong>{" "}
          The tools are not financial, tax, legal, medical, fitness,
          engineering or other professional advice. For decisions involving
          money, health, safety, contracts, grades or legal deadlines, confirm
          the figures with the relevant institution or a qualified
          professional.
        </p>

        <h2 className={h2}>Your data</h2>
        <p>
          The tools run in your web browser. Text, numbers and files you enter
          are processed on your device and are not uploaded to our servers.
          The site does rely on third-party services, such as Google AdSense
          advertising and our hosting provider, which may use cookies or logs. See the{" "}
          <Link href="/privacy" className={link}>
            privacy policy
          </Link>{" "}
          for details.
        </p>

        <h2 className={h2}>Acceptable use</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Do not use the site for anything unlawful.</li>
          <li>
            Do not try to disrupt, overload or gain unauthorized access to the
            site or its hosting.
          </li>
          <li>
            Do not use automated tools to scrape or copy the site&apos;s content
            in bulk, or republish it as your own.
          </li>
          <li>
            Do not interfere with advertisements, including clicking ads
            artificially or encouraging others to do so.
          </li>
        </ul>

        <h2 className={h2}>Content and intellectual property</h2>
        <p>
          The text, design and code of {SITE_NAME} are protected by copyright.
          You are welcome to use the tools and link to any page. Results you
          generate with the tools are yours to use however you like.
        </p>

        <h2 className={h2}>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, {SITE_NAME} and its operator
          are not liable for any loss or damage arising from your use of the
          site or reliance on any result, including financial loss, lost data
          or missed deadlines.
        </p>

        <h2 className={h2}>Third-party links and ads</h2>
        <p>
          The site may show advertisements or link to other websites. We do not
          control those sites and are not responsible for their content,
          products or privacy practices.
        </p>

        <h2 className={h2}>Changes to these terms</h2>
        <p>
          We may update these terms from time to time. The date at the top of
          this page shows when they last changed. Continuing to use the site
          after a change means you accept the updated terms.
        </p>

        <h2 className={h2}>Contact</h2>
        <p>
          Found an error in a tool or have a question about these terms? Email{" "}
          <a href="mailto:f1zxh9jn@mail.grokbot.com" className={link}>
            f1zxh9jn@mail.grokbot.com
          </a>{" "}
          or visit the{" "}
          <Link href="/contact" className={link}>
            contact page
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
