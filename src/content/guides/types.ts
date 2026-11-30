export type GuideExample = {
  title: string;
  /** Plain-text paragraphs explaining the example step by step. */
  body: string[];
  /** Optional preformatted block (input/output, code, or a small table). */
  code?: string;
};

export type ToolGuide = {
  /** Optional "About" paragraphs shown first. */
  overview?: string[];
  /** Ordered "How to use" steps. */
  howTo: string[];
  /** At least one worked example with verified numbers. */
  examples: GuideExample[];
  /** Formula or method, explained in plain words. */
  method: {
    heading: string;
    paragraphs: string[];
    formula?: string;
  };
  /** Common use cases. */
  useCases: string[];
  /** Tips and common mistakes. */
  tips: string[];
};
