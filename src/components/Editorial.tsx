import Link from "next/link";
import type { ReactNode } from "react";

/** Formats an ISO date (YYYY-MM-DD) as "December 27, 2026". */
export function formatUpdatedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Subtle visible "Last updated" line. */
export function LastUpdated({
  date,
  className = "",
}: {
  date: string;
  className?: string;
}) {
  return (
    <p className={`text-sm text-zinc-500 dark:text-zinc-400 ${className}`}>
      Last updated:{" "}
      <time dateTime={date} className="text-zinc-600 dark:text-zinc-300">
        {formatUpdatedDate(date)}
      </time>
    </p>
  );
}

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

/** Renders a small inline subset: [text](href), **bold** and `code`. */
export function Inline({ text }: { text: string }): ReactNode {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(INLINE)) {
    const idx = m.index ?? 0;
    if (idx > last) nodes.push(text.slice(last, idx));
    if (m[1] !== undefined) {
      const href = m[2];
      const cls =
        "font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-600 dark:hover:decoration-zinc-300";
      nodes.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href} className={cls}>
            {m[1]}
          </Link>
        ) : (
          <a key={key++} href={href} className={cls}>
            {m[1]}
          </a>
        ),
      );
    } else if (m[3] !== undefined) {
      nodes.push(
        <strong key={key++} className="font-semibold text-zinc-900 dark:text-zinc-100">
          {m[3]}
        </strong>,
      );
    } else if (m[4] !== undefined) {
      nodes.push(
        <code
          key={key++}
          className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[0.9em] text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
        >
          {m[4]}
        </code>,
      );
    }
    last = idx + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "pre"; text: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "callout"; title?: string; text: string };

export type ContentSection = {
  id: string;
  heading: string;
  blocks: ContentBlock[];
};

const pCls = "text-base leading-relaxed text-zinc-700 dark:text-zinc-300";
const preCls =
  "overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono text-sm leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200";

export function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className={pCls}>
                <Inline text={b.text} />
              </p>
            );
          case "h3":
            return (
              <h3
                key={i}
                id={b.id}
                className="scroll-mt-20 pt-2 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
              >
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className={`list-disc space-y-2 pl-6 ${pCls}`}>
                {b.items.map((it) => (
                  <li key={it}>
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className={`list-decimal space-y-2 pl-6 ${pCls}`}>
                {b.items.map((it) => (
                  <li key={it}>
                    <Inline text={it} />
                  </li>
                ))}
              </ol>
            );
          case "pre":
            return (
              <pre key={i} className={preCls}>
                <code>{b.text}</code>
              </pre>
            );
          case "callout":
            return (
              <div
                key={i}
                className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
              >
                {b.title && (
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {b.title}
                  </p>
                )}
                <p className={`${b.title ? "mt-1 " : ""}text-sm leading-relaxed text-zinc-700 dark:text-zinc-300`}>
                  <Inline text={b.text} />
                </p>
              </div>
            );
          case "table":
            return (
              <div
                key={i}
                className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800"
              >
                <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                  {b.caption && (
                    <caption className="bg-zinc-50 px-4 py-2 text-left text-xs font-medium uppercase tracking-wide text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                      {b.caption}
                    </caption>
                  )}
                  <thead className="bg-zinc-50 dark:bg-zinc-900">
                    <tr>
                      {b.headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="border-b border-zinc-200 px-4 py-2 font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-50"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr
                        key={r}
                        className="border-b border-zinc-100 last:border-0 dark:border-zinc-900"
                      >
                        {row.map((cell, c) => (
                          <td
                            key={c}
                            className="px-4 py-2 align-top text-zinc-700 dark:text-zinc-300"
                          >
                            <Inline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}

/** Plain text of blocks, for word counts. */
export function blocksText(blocks: ContentBlock[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "p":
        case "h3":
        case "callout":
          return (b.type === "callout" && b.title ? b.title + " " : "") + b.text;
        case "ul":
        case "ol":
          return b.items.join(" ");
        case "pre":
          return b.text;
        case "table":
          return [b.caption ?? "", ...b.headers, ...b.rows.flat()].join(" ");
      }
    })
    .join(" ");
}

export function countWords(text: string): number {
  const plain = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*\`]/g, " ");
  return plain.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
