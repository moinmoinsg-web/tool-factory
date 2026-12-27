import type { EditorialGuide } from "./types";

export const marginMarkupPricingGuide: EditorialGuide = {
  slug: "margin-markup-pricing-guide",
  title: "Finance & Small Business Guide to Margin, Markup and Pricing",
  metaTitle: "Margin vs Markup Guide: Formulas, Pricing Examples & Profit Calculations",
  metaDescription:
    "Understand margin versus markup, set prices for a target margin, see how discounts erode profit, and check savings interest. Includes formulas and verified worked examples.",
  summary:
    "How margin and markup differ, how to price for a target profit, how discounts affect margin, and how compounding changes what a fixed deposit earns, with checked examples.",
  categoryIds: ["money", "math"],
  relatedToolSlugs: [
    "margin-calculator",
    "markup-calculator",
    "percentage-calculator",
    "fd-calculator",
    "tip-calculator",
  ],
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  intro: [
    {
      type: "p",
      text: "Pricing is one of the few business decisions where a small misunderstanding can quietly remove a large share of profit. The most common misunderstanding is treating margin and markup as the same thing. They are closely related, but they answer different questions, and swapping one for the other leads to prices that are lower than intended.",
    },
    {
      type: "p",
      text: "This guide explains both measures, shows how to convert between them, works through pricing for a target margin, and looks at how discounts change profit. It finishes with two everyday money calculations: compound interest on a fixed deposit and splitting a bill with a tip. Every example can be checked with the linked calculators.",
    },
  ],
  sections: [
    {
      id: "definitions",
      heading: "1. Margin and markup: two views of the same profit",
      blocks: [
        {
          type: "p",
          text: "Gross profit is selling price minus cost. **Margin** expresses that profit as a percentage of the selling price. **Markup** expresses the same profit as a percentage of the cost.",
        },
        {
          type: "pre",
          text: "Gross profit = price − cost\nMargin %     = (price − cost) ÷ price × 100\nMarkup %     = (price − cost) ÷ cost × 100",
        },
        { type: "h3", text: "Worked example: cost $40, price $60" },
        {
          type: "p",
          text: "The gross profit is $60 − $40 = $20. The margin is $20 ÷ $60 × 100 ≈ 33.33%. The markup is $20 ÷ $40 × 100 = 50%. Same $20 of profit, two different percentages. You can confirm both with the [Margin Calculator](/tools/margin-calculator) and the [Markup Calculator](/tools/markup-calculator).",
        },
        {
          type: "pre",
          text: "Profit = 60 − 40 = 20\nMargin = 20 ÷ 60 × 100 = 33.3333%\nMarkup = 20 ÷ 40 × 100 = 50%",
        },
        {
          type: "p",
          text: "Because the selling price is always larger than the cost when there is a profit, the margin percentage is always smaller than the markup percentage for the same sale.",
        },
      ],
    },
    {
      id: "convert",
      heading: "2. Converting between margin and markup",
      blocks: [
        {
          type: "p",
          text: "If a supplier, marketplace or business partner quotes one measure and you plan with the other, convert before setting prices.",
        },
        {
          type: "pre",
          text: "Margin % = markup ÷ (100 + markup) × 100\nMarkup % = margin ÷ (100 − margin) × 100",
        },
        {
          type: "p",
          text: "A 50% markup corresponds to a margin of 50 ÷ 150 × 100 ≈ 33.33%. A 40% margin corresponds to a markup of 40 ÷ 60 × 100 ≈ 66.67%.",
        },
        {
          type: "table",
          caption: "Equivalent markups and margins",
          headers: ["Markup", "Margin", "Price on a $40 cost"],
          rows: [
            ["25%", "20%", "$50.00"],
            ["50%", "33.33%", "$60.00"],
            ["66.67%", "40%", "$66.67"],
            ["100%", "50%", "$80.00"],
            ["150%", "60%", "$100.00"],
          ],
        },
        {
          type: "p",
          text: "The table shows why the confusion matters. A seller who wants a 50% margin needs a 100% markup, doubling the cost. Adding 50% to cost instead produces only a 33.33% margin.",
        },
      ],
    },
    {
      id: "target-price",
      heading: "3. Setting a price for a target margin or markup",
      blocks: [
        {
          type: "pre",
          text: "Price for a target margin = cost ÷ (1 − margin ÷ 100)\nPrice for a target markup = cost × (1 + markup ÷ 100)",
        },
        { type: "h3", text: "Worked example: $40 cost, 40% target" },
        {
          type: "p",
          text: "For a 40% margin, the price is $40 ÷ (1 − 0.40) = $40 ÷ 0.60 ≈ $66.67. For a 40% markup, the price is $40 × 1.40 = $56.00. The difference is $10.67 per item. On 500 sales, that is about $5,333 less revenue, and because the cost is the same either way, about $5,333 less gross profit.",
        },
        {
          type: "pre",
          text: "Target 40% margin: 40 ÷ 0.60 = 66.6667 → $66.67\nTarget 40% markup: 40 × 1.40 = 56.00   → $56.00\nDifference per item: 10.6667 → $10.67\nOver 500 items: 10.6667 × 500 = 5,333.33 → about $5,333",
        },
        {
          type: "callout",
          title: "Check",
          text: "At $66.67, profit is $26.67 and margin is 26.67 ÷ 66.67 × 100 ≈ 40%. At $56.00, profit is $16.00 and margin is 16 ÷ 56 × 100 ≈ 28.57%.",
        },
      ],
    },
    {
      id: "costs",
      heading: "4. What counts as cost",
      blocks: [
        {
          type: "p",
          text: "Margin calculations are only as good as the cost figure you enter. For a product, the relevant cost is usually the landed cost per unit: the purchase price plus inbound shipping, duties and any packaging. For sales through a marketplace or card processor, percentage fees are charged on the selling price, so they reduce margin directly.",
        },
        { type: "h3", text: "Worked example: a percentage fee" },
        {
          type: "p",
          text: "Suppose an item costs $40 and sells for $66.67, a 40% margin. If a platform charges a 10% fee on the selling price, the fee is $6.67. Profit after the fee is $66.67 − $40 − $6.67 = $20.00, and the margin after fees is $20.00 ÷ $66.67 × 100 ≈ 30%. The fee took about 10 percentage points off the margin.",
        },
        {
          type: "pre",
          text: "Fee          = 66.6667 × 0.10 = 6.6667\nProfit       = 66.6667 − 40 − 6.6667 = 20.00\nMargin (net) = 20 ÷ 66.6667 × 100 ≈ 30.00%",
        },
        {
          type: "p",
          text: "Fixed overheads such as rent and salaries are usually handled separately, after gross margin, but they still need to be covered by the total gross profit across all sales.",
        },
      ],
    },
    {
      id: "discounts",
      heading: "5. How discounts erode margin",
      blocks: [
        {
          type: "p",
          text: "A discount comes entirely out of profit, while the cost stays the same. That means a discount reduces margin by more than its headline percentage might suggest.",
        },
        { type: "h3", text: "Worked example: 10% off a $100 item that costs $60" },
        {
          type: "p",
          text: "Before the discount, profit is $40 and margin is 40%. After a 10% discount the price is $90, profit is $30, and margin is $30 ÷ $90 × 100 ≈ 33.33%. Profit fell by 25%, from $40 to $30, even though the discount was only 10%.",
        },
        {
          type: "pre",
          text: "Before: profit = 100 − 60 = 40; margin = 40%\nAfter:  price = 90; profit = 90 − 60 = 30; margin = 30 ÷ 90 × 100 = 33.3333%\nProfit reduction = (40 − 30) ÷ 40 × 100 = 25%",
        },
        {
          type: "p",
          text: "To keep the same total profit after a discount, you need to sell more units. In this example, each discounted sale earns $30 instead of $40, so you need 40 ÷ 30 ≈ 1.333 times as many sales, about 33.3% more, just to break even on profit. Use the [Percentage Calculator](/tools/percentage-calculator) for discount amounts and percentage changes.",
        },
      ],
    },
    {
      id: "break-even",
      heading: "6. Contribution margin and break-even units",
      blocks: [
        {
          type: "p",
          text: "Contribution per unit is the selling price minus variable cost per unit. It is the amount each sale contributes toward fixed costs. Break-even units are fixed costs divided by contribution per unit, rounded up.",
        },
        {
          type: "pre",
          text: "Contribution per unit = price − variable cost per unit\nBreak-even units      = fixed costs ÷ contribution per unit",
        },
        { type: "h3", text: "Worked example" },
        {
          type: "p",
          text: "A small workshop has $3,000 of fixed costs per month. Each product sells for $66.67 and has a variable cost of $40, so contribution is $26.67 per unit. Break-even is 3,000 ÷ 26.6667 = 112.5, so 113 units per month.",
        },
        {
          type: "pre",
          text: "Contribution = 66.6667 − 40 = 26.6667\nBreak-even   = 3,000 ÷ 26.6667 = 112.5 → 113 units",
        },
      ],
    },
    {
      id: "deposits",
      heading: "7. Compound interest on a fixed deposit",
      blocks: [
        {
          type: "p",
          text: "Savings products use percentages too. A fixed deposit earns compound interest, where interest is added to the balance and itself earns interest in later periods. The [FD Calculator](/tools/fd-calculator) uses:",
        },
        {
          type: "pre",
          text: "A = P × (1 + r ÷ n) ^ (n × t)",
        },
        {
          type: "p",
          text: "where P is the deposit, r is the annual interest rate as a decimal, n is the number of compounding periods per year, and t is the term in years.",
        },
        { type: "h3", text: "Worked example: $10,000 at 3.5% for 2 years, compounded quarterly" },
        {
          type: "pre",
          text: "A = 10,000 × (1 + 0.035 ÷ 4) ^ (4 × 2)\n  = 10,000 × (1.00875) ^ 8\n  = 10,000 × 1.07218168\n  ≈ 10,721.82\nInterest ≈ 721.82",
        },
        {
          type: "p",
          text: "With annual compounding instead, A = 10,000 × (1.035)² = 10,000 × 1.071225 = $10,712.25, or $712.25 of interest. Quarterly compounding earns about $9.57 more over the two years. The difference is small here, but it grows with larger deposits, higher rates and longer terms, which is why comparing the effective yield matters more than comparing headline rates alone.",
        },
      ],
    },
    {
      id: "tips",
      heading: "8. Tips and splitting a bill",
      blocks: [
        {
          type: "p",
          text: "The [Tip Calculator](/tools/tip-calculator) applies a percentage to the bill and divides the total among the group.",
        },
        { type: "h3", text: "Worked example: $86.40 bill, 15% tip, 4 people" },
        {
          type: "pre",
          text: "Tip       = 86.40 × 0.15 = 12.96\nTotal     = 86.40 + 12.96 = 99.36\nPer person = 99.36 ÷ 4 = 24.84",
        },
        {
          type: "p",
          text: "Check whether a service charge is already included before adding a tip, and whether the tip should be calculated before or after tax, which varies by custom and location.",
        },
      ],
    },
    {
      id: "mistakes",
      heading: "9. Common pricing mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Applying a target margin as a markup.** A 40% margin needs a price of cost ÷ 0.60, not cost × 1.40.",
            "**Using purchase price as cost.** Include freight, duties, packaging and per-sale fees.",
            "**Ignoring fees charged on the selling price.** Percentage fees reduce margin directly.",
            "**Discounting without checking profit.** A 10% discount can remove 25% or more of profit.",
            "**Comparing interest rates without compounding frequency.** Use the effective yield.",
            "**Rounding too early.** Keep cents precise through the calculation and round the final price.",
          ],
        },
        {
          type: "p",
          text: "This guide is general information, not financial advice. For decisions about taxes, loans or investments, check with a qualified professional. Browse all related tools on the [Money & business calculators](/categories/money) page.",
        },
      ],
    },
  ],
};
