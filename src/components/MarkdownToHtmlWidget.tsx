"use client";

import { useState } from "react";
import { markdownToHtml } from "@/lib/markdown";

const areaClass =
  "h-64 w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const SAMPLE = "# Hello World\n\nThis is **bold** and *italic* text.\n\n- Apples\n- Bananas\n\nVisit [Example](https://example.com).";

export function MarkdownToHtmlWidget() {
  const [md, setMd] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);
  const html = markdownToHtml(md);

  async function copy() {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-medium">
          Markdown
          <textarea className={areaClass} value={md} onChange={(e) => setMd(e.target.value)} spellCheck={false} />
        </label>
        <label className="block text-sm font-medium">
          HTML
          <textarea className={areaClass} value={html} readOnly spellCheck={false} />
        </label>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={copy} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">
          {copied ? "Copied!" : "Copy HTML"}
        </button>
        <button type="button" onClick={() => setMd("")} className="rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-700">
          Clear
        </button>
      </div>
      <div>
        <p className="mb-1 text-sm font-medium">Preview</p>
        <div
          className="rounded-lg border border-zinc-200 p-4 text-sm dark:border-zinc-800 [&_a]:text-blue-600 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-zinc-100 [&_code]:px-1 dark:[&_code]:bg-zinc-800 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-2 [&_pre]:overflow-auto [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
