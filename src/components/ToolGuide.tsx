import type { ToolGuide as ToolGuideData } from "@/content/guides";

type ToolGuideProps = {
  title: string;
  guide: ToolGuideData;
};

const h2 =
  "text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50";
const h3 = "text-base font-semibold text-zinc-900 dark:text-zinc-100";
const p = "text-base leading-relaxed text-zinc-700 dark:text-zinc-300";
const pre =
  "overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono text-sm leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200";

/** Long-form guide content rendered below every tool widget. */
export function ToolGuide({ title, guide }: ToolGuideProps) {
  return (
    <article className="mt-12 max-w-3xl space-y-10" aria-label={`${title} guide`}>
      {guide.overview && guide.overview.length > 0 && (
        <section aria-labelledby="about-tool-heading">
          <h2 id="about-tool-heading" className={h2}>
            About the {title}
          </h2>
          <div className="mt-4 space-y-3">
            {guide.overview.map((para) => (
              <p key={para} className={p}>
                {para}
              </p>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="how-to-heading">
        <h2 id="how-to-heading" className={h2}>
          How to use the {title}
        </h2>
        <ol className={`mt-4 list-decimal space-y-2 pl-6 ${p}`}>
          {guide.howTo.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="example-heading">
        <h2 id="example-heading" className={h2}>
          {guide.examples.length > 1 ? "Worked examples" : "Worked example"}
        </h2>
        <div className="mt-4 space-y-6">
          {guide.examples.map((ex) => (
            <div key={ex.title} className="space-y-3">
              <h3 className={h3}>{ex.title}</h3>
              {ex.code && ex.body.length > 0 && ex.body[0].endsWith(":") ? (
                <>
                  {ex.body.map((para) => (
                    <p key={para} className={p}>
                      {para}
                    </p>
                  ))}
                  <pre className={pre}>
                    <code>{ex.code}</code>
                  </pre>
                </>
              ) : (
                <>
                  {ex.code && (
                    <pre className={pre}>
                      <code>{ex.code}</code>
                    </pre>
                  )}
                  {ex.body.map((para) => (
                    <p key={para} className={p}>
                      {para}
                    </p>
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="method-heading">
        <h2 id="method-heading" className={h2}>
          {guide.method.heading}
        </h2>
        {guide.method.formula && (
          <p className={`mt-4 ${pre}`}>{guide.method.formula}</p>
        )}
        <div className="mt-4 space-y-3">
          {guide.method.paragraphs.map((para) => (
            <p key={para} className={p}>
              {para}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="uses-heading">
        <h2 id="uses-heading" className={h2}>
          Common uses
        </h2>
        <ul className={`mt-4 list-disc space-y-2 pl-6 ${p}`}>
          {guide.useCases.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tips-heading">
        <h2 id="tips-heading" className={h2}>
          Tips and common mistakes
        </h2>
        <ul className={`mt-4 list-disc space-y-2 pl-6 ${p}`}>
          {guide.tips.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        Results are calculated in your browser and are provided for general
        information. Double-check important figures before relying on them.
      </p>
    </article>
  );
}
