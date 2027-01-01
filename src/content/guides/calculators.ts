import type { ToolGuide } from "./types";

export const calculatorGuides: Record<string, ToolGuide> = {
  "fd-calculator": {
    howTo: [
      "Enter the amount you plan to deposit (the principal).",
      "Type the annual interest rate your bank quotes, as a percentage such as 7 for 7%.",
      "Set the term of the deposit in years and months, for example 1 year and 6 months for an 18-month deposit.",
      "Choose the compounding frequency printed in your deposit terms: monthly, quarterly, half-yearly or yearly.",
      "Read the maturity amount, the total interest earned and the effective annual yield. Change any input to compare offers side by side.",
    ],
    examples: [
      {
        title: "A 5-year deposit compounded quarterly",
        body: [
          "Suppose you deposit 10,000 at 7% a year for 5 years, and the bank compounds interest quarterly. Quarterly means n = 4 periods a year, so each period earns 7% ÷ 4 = 1.75%, and there are 4 × 5 = 20 periods in total.",
          "Maturity = 10,000 × (1.0175)^20 = 14,147.78. The interest earned is 14,147.78 − 10,000 = 4,147.78. The effective annual yield is (1.0175)^4 − 1 = 7.19%, slightly more than the quoted 7% because interest earns interest within the year.",
          "For comparison, the same deposit compounded yearly grows to 10,000 × 1.07^5 = 14,025.52, and compounded monthly it reaches 14,176.25. The gap between yearly and monthly here is about 150, which is worth knowing when two banks quote the same headline rate.",
        ],
      },
    ],
    method: {
      heading: "How fixed deposit interest is calculated",
      formula: "A = P × (1 + r ÷ n)^(n × t)",
      paragraphs: [
        "P is the amount you deposit, r is the annual rate written as a decimal (7% becomes 0.07), n is how many times a year interest is added to the balance, and t is the term in years. A is the amount you receive at maturity.",
        "Each compounding period, the bank adds r ÷ n of the current balance. Because the next period's interest is calculated on the larger balance, growth speeds up slightly over time. Total interest is simply A − P.",
        "The effective annual yield, (1 + r ÷ n)^n − 1, converts any compounding schedule into a single yearly figure, so you can compare a quarterly deposit with a monthly one fairly.",
      ],
    },
    useCases: [
      "Comparing fixed deposit offers from different banks before you lock in money.",
      "Checking the maturity figure on a bank's deposit confirmation.",
      "Planning a savings goal, such as a home deposit or school fees due on a known date.",
      "Seeing how much a longer term or a slightly higher rate is really worth.",
    ],
    tips: [
      "Use the compounding frequency in your contract, not the one you assume. Many banks compound quarterly, but some pay simple interest on short deposits.",
      "Results are before tax. Interest is usually taxable income, and some banks withhold tax at source, so your take-home amount can be lower.",
      "Breaking a deposit early often triggers a penalty or a lower rate, so the maturity amount assumes you hold it to the end.",
      "If a bank pays interest out to you every quarter instead of adding it to the deposit, there is no compounding. Use yearly compounding with a 1-year term to estimate each year's payout instead.",
    ],
  },

  "percentage-calculator": {
    howTo: [
      "Pick the box that matches your question, for example \"What is X% of Y?\" or \"Percentage change from A to B\".",
      "Type the two numbers into that box. You can use decimals and negative numbers.",
      "Read the answer and the formula shown underneath, which spells out exactly what was calculated.",
      "Use a different box for a related question, such as finding the original price before a discount.",
    ],
    examples: [
      {
        title: "Four everyday percentage questions",
        body: [
          "What is 20% of 150? Divide 20 by 100 to get 0.20, then multiply by 150. The answer is 30.",
          "What percent is 30 of 120? Divide the part by the whole and multiply by 100: 30 ÷ 120 × 100 = 25%.",
          "A price rises from 80 to 100. The change is 100 − 80 = 20, and 20 ÷ 80 × 100 = 25%, so it is a 25% increase. Going back down from 100 to 80 is a 20% decrease, because the base is now 100.",
          "A jacket costs 64 after a 20% discount. The sale price is 80% of the original, so the original was 64 ÷ 0.80 = 80.",
        ],
      },
    ],
    method: {
      heading: "The percentage formulas in plain words",
      formula: "part = percent ÷ 100 × whole    percent = part ÷ whole × 100    change % = (new − old) ÷ old × 100",
      paragraphs: [
        "A percentage is a number out of 100. Every percentage question links three things: a part, a whole and a percent. Knowing any two lets you find the third.",
        "Percentage change always uses the starting value as its base. Percentage difference is different: it compares two values with no clear starting point, so it divides the gap by the average of the two. For 10 and 15 that is 5 ÷ 12.5 × 100 = 40%.",
        "To add a percentage, multiply by 1 plus the decimal (add 15% by multiplying by 1.15). To remove one, multiply by 1 minus the decimal.",
      ],
    },
    useCases: [
      "Working out discounts, sales tax or service charges while shopping.",
      "Turning test scores and survey counts into percentages.",
      "Tracking growth in prices, salaries, website traffic or sales from one period to the next.",
      "Reversing a percentage to find a pre-tax or pre-discount amount.",
    ],
    tips: [
      "A rise and a fall of the same percentage do not cancel out. 100 up 50% is 150, and 150 down 50% is 75.",
      "Do not add percentages that apply one after another. A 20% discount followed by an extra 10% off is 28% off in total, not 30%, because the second discount applies to the reduced price.",
      "Percentage points are not the same as percent. An interest rate moving from 4% to 5% is a 1 percentage point rise but a 25% increase.",
      "When removing tax from a total, divide by 1.08 (for 8% tax) rather than subtracting 8%. Subtracting 8% of the total gives the wrong pre-tax amount.",
    ],
  },

  "margin-calculator": {
    howTo: [
      "To check an existing product, enter its cost and selling price in the first box. You get gross margin, markup and gross profit.",
      "To set a price, enter your cost and the margin you want in the second box. The calculator returns the selling price that achieves it.",
      "To find the most you can pay a supplier, use the box that works backwards from a selling price and target margin to a maximum cost.",
      "Use the converter at the end to translate a margin percentage into the equivalent markup, or the other way round.",
    ],
    examples: [
      {
        title: "Checking a product and pricing a new one",
        body: [
          "A product costs 60 to make and sells for 100. Gross profit is 100 − 60 = 40. Gross margin is profit divided by selling price: 40 ÷ 100 = 40%. Markup is profit divided by cost: 40 ÷ 60 = 66.67%. The same sale can be described as a 40% margin or a 66.67% markup.",
          "Now you want a 35% margin on a new item that costs 52. The cost must be 65% of the price (100% − 35%), so the price is 52 ÷ 0.65 = 80. Check: profit is 80 − 52 = 28, and 28 ÷ 80 = 35%.",
        ],
      },
    ],
    method: {
      heading: "How margin, markup and profit relate",
      formula: "margin % = (price − cost) ÷ price × 100    price for a target margin = cost ÷ (1 − margin)",
      paragraphs: [
        "Gross profit is the money left from a sale after paying for the item itself: price minus cost. Margin expresses that profit as a share of the selling price, while markup expresses it as a share of the cost.",
        "Because price is always larger than cost when you make a profit, margin is always the smaller of the two figures. You can convert between them: markup = margin ÷ (1 − margin), and margin = markup ÷ (1 + markup).",
        "A margin can never reach 100%, since that would mean the item cost nothing. Markup has no upper limit.",
      ],
    },
    useCases: [
      "Setting retail prices that hit a target gross margin.",
      "Checking whether a supplier price increase still leaves enough profit.",
      "Comparing products or sales channels on a like-for-like margin basis.",
      "Translating a margin goal from a business plan into a markup the sales team can apply.",
    ],
    tips: [
      "The most common pricing mistake is adding your target margin to cost as if it were markup. Adding 40% to a cost of 60 gives 84, which is only a 28.6% margin.",
      "Gross margin ignores overheads such as rent, wages and marketing. A healthy gross margin still has to cover those costs before you make a net profit.",
      "Include every direct cost in \"cost\": shipping in, packaging and payment fees can shrink margin noticeably.",
      "When you discount, margin falls faster than you might expect. A 10% price cut on a 40% margin product removes a quarter of your profit.",
    ],
  },

  "gpa-calculator": {
    howTo: [
      "Add one row per course. Give it a name if you like, choose the letter grade and enter the credit hours.",
      "Mark Honors or AP/IB courses if your school weights them, so the weighted GPA includes the bonus.",
      "Read your semester GPA, both unweighted (standard 4.0 scale) and weighted.",
      "To get a cumulative GPA, enter your previous GPA and the total credits it covers.",
      "To plan ahead, enter a target GPA and the credits you still have left to see the average you need.",
    ],
    examples: [
      {
        title: "A four-course semester",
        body: [
          "Take English (A, 3 credits), Calculus (B+, 4 credits), Biology (A−, 4 credits) and History (B, 3 credits). On the 4.0 scale, those grades are worth 4.0, 3.3, 3.7 and 3.0 points.",
          "Multiply each by its credits: 4.0 × 3 = 12, 3.3 × 4 = 13.2, 3.7 × 4 = 14.8 and 3.0 × 3 = 9. The total is 49 quality points over 14 credits, so the GPA is 49 ÷ 14 = 3.50.",
          "If Calculus was an AP class, it earns a 1.0 bonus (4.3 × 4 = 17.2), so the weighted GPA becomes 53 ÷ 14 = 3.79.",
          "If you already had a 3.20 GPA over 30 credits, the cumulative GPA is (3.20 × 30 + 49) ÷ (30 + 14) = 145 ÷ 44 = 3.30.",
        ],
      },
    ],
    method: {
      heading: "How GPA is calculated",
      formula: "GPA = Σ(grade points × credits) ÷ Σ(credits)",
      paragraphs: [
        "Each letter grade maps to grade points: A and A+ = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7 and F = 0.",
        "Grade points are multiplied by credit hours, so a 4-credit class affects your GPA more than a 1-credit class. Add up those quality points and divide by the total credits.",
        "For the weighted GPA, this calculator adds 0.5 for Honors and 1.0 for AP/IB courses. An F never receives a bonus. A cumulative GPA combines the quality points from past terms with the new ones in exactly the same way.",
      ],
    },
    useCases: [
      "Checking your semester GPA as soon as grades are posted.",
      "Estimating whether you meet a scholarship, honors list or program requirement.",
      "Planning the grades you need next term to reach a target cumulative GPA.",
      "Comparing weighted and unweighted GPA for college applications.",
    ],
    tips: [
      "Schools differ. Some count A+ as 4.3, some do not use minus grades, and weighting rules vary. Check your school's handbook if your official GPA differs.",
      "Pass/fail and withdrawn courses usually do not count toward GPA, so leave them out.",
      "Do not average GPAs from different terms directly unless they cover the same number of credits. Use the cumulative box, which weights by credits.",
      "A retaken course may replace the old grade at some schools and be averaged at others.",
    ],
  },

  "date-calculator": {
    howTo: [
      "To count days, enter a start date and an end date in the first box. You get calendar days, exact weeks and business days.",
      "To move a date, choose a starting date, an amount and a unit (days, weeks, months or years), then pick Add or Subtract.",
      "To find a weekday, enter any date in the day-of-the-week box.",
      "To work out an age or a duration, enter the birth or start date and an \"as of\" date.",
    ],
    examples: [
      {
        title: "Counting days and finding a deadline",
        body: [
          "From 1 January 2026 to 5 November 2026 there are 308 calendar days. Of those, 220 are business days (Monday to Friday). The business-day count includes the end date but not the start date, the same way you would count \"days from now\".",
          "Adding 30 days to 30 November 2026 lands on Wednesday 30 December 2026. Christmas Day 2026 falls on a Friday.",
          "Someone born on 15 January 2000 is 26 years, 10 months and 15 days old on 30 November 2026.",
        ],
      },
    ],
    method: {
      heading: "How the date math works",
      paragraphs: [
        "Days between two dates are counted on the calendar, so leap days (such as 29 February 2028) are included automatically. Weeks are simply days divided by 7.",
        "Business days skip Saturdays and Sundays. Public holidays differ by country and are not removed, so subtract any that apply to you.",
        "Adding months keeps the same day number where possible. If that day does not exist in the target month, the result moves to the last day of that month, so 31 January plus one month gives 28 February (or 29 February in a leap year).",
        "Age is counted in whole years first, then whole months, then the remaining days.",
      ],
    },
    useCases: [
      "Counting down to an event, exam or trip.",
      "Working out a contract notice period, a payment due date or a 90-day deadline.",
      "Checking how many working days a project or leave request covers.",
      "Finding exact age for forms, eligibility rules or birthday planning.",
    ],
    tips: [
      "Decide whether you need to include both the start and end day. Hotel nights and loan days often count one way, event durations the other. Add 1 to the calendar-day result if you need both ends included.",
      "\"One month\" is not a fixed number of days. If a contract says 30 days, add 30 days, not one month.",
      "Legal and financial deadlines can move when they fall on a weekend or holiday. Check the rules that apply to you.",
      "Dates use your device's local calendar, so a date entered late at night is still treated as that calendar day.",
    ],
  },

  "1rm-calculator": {
    howTo: [
      "Enter the weight you lifted and choose lb or kg.",
      "Enter how many clean reps you completed with that weight (1 to 30).",
      "Compare the estimates from the six formulas and the average of all of them.",
      "Use the percentage chart to pick working weights, for example 80% of your estimated max for sets of five.",
    ],
    examples: [
      {
        title: "100 kg for 5 reps",
        body: [
          "You bench pressed 100 kg for 5 reps. Epley estimates 100 × (1 + 5 ÷ 30) = 116.7 kg. Brzycki gives 100 × 36 ÷ (37 − 5) = 112.5 kg. O'Conner gives 100 × (1 + 5 ÷ 40) = 112.5 kg. Lombardi gives 100 × 5^0.1 = 117.5 kg.",
          "Mayhew comes out at about 119.0 kg and Wathan at about 116.6 kg. The average of all six is about 115.8 kg, which is a sensible single figure to plan with.",
          "If you train at 80% of that estimate, your working weight is about 92.6 kg, rounded to the nearest plate you have.",
        ],
      },
    ],
    method: {
      heading: "How one-rep max formulas work",
      formula: "Epley: 1RM = w × (1 + reps ÷ 30)    Brzycki: 1RM = w × 36 ÷ (37 − reps)",
      paragraphs: [
        "Every formula takes the weight lifted (w) and the reps completed and predicts the heaviest single rep you could manage. They were fitted to data from different groups of lifters, which is why they disagree slightly.",
        "Epley and O'Conner assume each extra rep adds a fixed share of strength. Brzycki curves more steeply at higher reps. Lombardi uses a power curve, and Mayhew and Wathan use exponential curves.",
        "Estimates are most accurate between about 2 and 10 reps. At very high reps, endurance plays a bigger role and the formulas spread apart.",
      ],
    },
    useCases: [
      "Setting training weights for programs written as percentages of your max.",
      "Tracking strength progress without testing a true one-rep max.",
      "Comparing sets done at different weights and rep counts.",
      "Choosing a realistic opener for a powerlifting meet.",
    ],
    tips: [
      "Use a set taken close to failure with good form. A set where you had several reps left will underestimate your max.",
      "Treat the result as an estimate, not a target to attempt cold. Warm up properly and use a spotter or safety bars before trying a heavy single.",
      "Your estimated max differs by lift. Calculate it separately for squat, bench press and deadlift.",
      "Re-estimate every few weeks rather than chasing a new number every session.",
    ],
  },

  "markup-calculator": {
    howTo: [
      "To find the markup on a product, enter its cost and selling price in the first box. You also see the profit and the gross margin.",
      "To set a price, enter the cost and the markup percentage you want. The calculator gives the selling price and profit.",
      "To work backwards, enter a selling price and the markup that was applied to find the original cost.",
    ],
    examples: [
      {
        title: "Finding markup and setting a price",
        body: [
          "You buy an item for 40 and sell it for 60. The profit is 20. Markup is profit divided by cost: 20 ÷ 40 = 50%. Gross margin is profit divided by price: 20 ÷ 60 = 33.33%.",
          "You want a 120% markup on an item that costs 25. Multiply the cost by 1 + 1.20 = 2.2, which gives a selling price of 55 and a profit of 30.",
          "Working backwards, a 55 price with a 120% markup means the cost was 55 ÷ 2.2 = 25.",
        ],
      },
    ],
    method: {
      heading: "The markup formula",
      formula: "markup % = (price − cost) ÷ cost × 100    price = cost × (1 + markup)",
      paragraphs: [
        "Markup measures how much you add on top of what you paid, as a percentage of that cost. A 100% markup doubles the cost, which some retailers call keystone pricing.",
        "Margin uses the selling price as its base instead of cost, so it is always the smaller number. To convert, margin = markup ÷ (1 + markup). A 50% markup equals a 33.33% margin.",
      ],
    },
    useCases: [
      "Pricing products in a shop or online store from supplier costs.",
      "Quoting jobs where materials are marked up by a set percentage.",
      "Checking a wholesaler's suggested retail price.",
      "Comparing your pricing with industry markup norms.",
    ],
    tips: [
      "Don't confuse markup with margin when someone gives you a target. \"30% margin\" needs a 42.86% markup, not 30%.",
      "Include shipping, duties and packaging in cost so the markup covers your real outlay.",
      "A high markup does not guarantee profit if sales volume is low or overheads are large.",
      "Round the final price to a sensible number, then re-check the markup that results.",
    ],
  },

  "standard-deviation-calculator": {
    howTo: [
      "Paste or type your numbers, separated by commas, spaces, semicolons or new lines.",
      "Choose Sample if your data is part of a larger group, or Population if it includes every value.",
      "Read the standard deviation, variance, mean, count, sum, minimum, maximum and range.",
      "Open the steps to see each part of the calculation and check it by hand.",
    ],
    examples: [
      {
        title: "Eight values",
        code: "2, 4, 4, 4, 5, 5, 7, 9",
        body: [
          "The sum is 40 and there are 8 values, so the mean is 5.",
          "Subtract the mean from each value and square the result: 9, 1, 1, 1, 0, 0, 4 and 16. These squared deviations add up to 32.",
          "Population variance is 32 ÷ 8 = 4, so the population standard deviation is √4 = 2.",
          "Sample variance divides by n − 1 instead: 32 ÷ 7 = 4.571, so the sample standard deviation is about 2.138.",
        ],
      },
    ],
    method: {
      heading: "What standard deviation measures",
      formula: "σ = √( Σ(x − mean)² ÷ N )    s = √( Σ(x − mean)² ÷ (n − 1) )",
      paragraphs: [
        "Standard deviation describes how spread out numbers are around their average. A small value means the numbers sit close to the mean, a large one means they are widely scattered.",
        "Variance is the average squared distance from the mean. Squaring stops positive and negative deviations from cancelling out. Taking the square root returns the result to the original units.",
        "The sample formula divides by n − 1 (Bessel's correction) because a sample tends to underestimate the spread of the whole group.",
      ],
    },
    useCases: [
      "Statistics homework and checking answers step by step.",
      "Measuring consistency in test scores, manufacturing measurements or delivery times.",
      "Gauging volatility in prices or returns.",
      "Spotting outliers that sit far from the mean.",
    ],
    tips: [
      "Most real-world data is a sample, so the sample option is usually correct.",
      "Standard deviation is sensitive to outliers. One extreme value can inflate it a lot, so check your data for typing errors.",
      "Do not compare standard deviations of data in different units or with very different means. Use the coefficient of variation (standard deviation ÷ mean) instead.",
      "For roughly bell-shaped data, about 68% of values fall within one standard deviation of the mean, and about 95% within two.",
    ],
  },

  "tip-calculator": {
    howTo: [
      "Enter the bill amount.",
      "Tap a preset tip (10%, 15%, 18%, 20% or 25%) or drag the slider to any percentage from 0% to 50%.",
      "Enter the number of people splitting the bill.",
      "Turn on round up if you want the total rounded to the next whole dollar, which makes paying cash easier.",
      "Read the tip, the total, and each person's share of both.",
    ],
    examples: [
      {
        title: "An $85 dinner for four",
        body: [
          "An 18% tip on $85 is 85 × 0.18 = $15.30, so the total is $100.30.",
          "Split four ways, each person pays $100.30 ÷ 4 = $25.075, which rounds to about $25.08.",
          "With round up turned on, the total becomes $101.00, the tip rises to $16.00 (an effective 18.8%) and each person pays $25.25.",
        ],
      },
    ],
    method: {
      heading: "How the tip is worked out",
      formula: "tip = bill × tip % ÷ 100    per person = (bill + tip) ÷ people",
      paragraphs: [
        "The tip is a percentage of the bill. Adding it to the bill gives the total, and dividing by the number of people gives each share.",
        "For a quick mental check, move the decimal point one place left to get 10% ($8.50 on $85), then add half again for 15% ($12.75) or double it for 20% ($17.00).",
      ],
    },
    useCases: [
      "Splitting a restaurant bill fairly among friends.",
      "Tipping for delivery, taxis, salons and other services.",
      "Working out what to leave when paying cash.",
      "Checking a suggested tip printed on a receipt.",
    ],
    tips: [
      "Many people tip on the pre-tax subtotal. Tipping on the total after tax is slightly more generous.",
      "Check the bill for an included service charge before adding a tip, especially for large groups.",
      "Tipping customs differ by country. In the US, 15% to 20% is typical for table service, while in many other countries tips are smaller or already included.",
      "Splitting evenly is simplest, but if orders differ a lot, work out each person's subtotal and tip on that instead.",
    ],
  },

  "ratio-calculator": {
    howTo: [
      "Choose Simplify to reduce a ratio, or Solve A:B = C:D to find a missing value.",
      "For simplifying, enter the parts of the ratio. Add a third part if you have a three-part ratio.",
      "For solving, fill in three of the four boxes in A : B = C : D and leave the unknown one empty.",
      "Read the simplified ratio (with A ÷ B as a decimal and the first part as a percentage of the total) or the missing value.",
    ],
    examples: [
      {
        title: "Simplifying and scaling",
        body: [
          "Simplify 12:18. The greatest common divisor of 12 and 18 is 6, so 12:18 becomes 2:3.",
          "A screen resolution of 1920 × 1080 has a GCD of 120, so its aspect ratio is 16:9.",
          "A recipe uses 3 cups of flour to 4 cups of milk. To find the milk for 15 cups of flour, solve 3:4 = 15:D. Cross-multiplying gives D = 4 × 15 ÷ 3 = 20 cups.",
          "Three-part ratios work the same way: 6:9:15 divides by 3 to give 2:3:5.",
        ],
      },
    ],
    method: {
      heading: "How ratios are simplified and solved",
      formula: "simplify: divide every part by the GCD    solve: D = B × C ÷ A",
      paragraphs: [
        "A ratio compares quantities. Dividing every part by the same number keeps the comparison unchanged, so dividing by the greatest common divisor gives the simplest whole-number form.",
        "Two equal ratios form a proportion. Because A ÷ B = C ÷ D, the cross products are equal (A × D = B × C), which lets you solve for any missing value.",
        "Decimals are scaled up to whole numbers first, so 1.5:2 is treated as 15:20 and simplifies to 3:4.",
      ],
    },
    useCases: [
      "Scaling recipes up or down.",
      "Finding screen or photo aspect ratios.",
      "Mixing paint, concrete, fertilizer or cleaning solutions.",
      "Reading map scales and model scales.",
      "Splitting money or shares between people in a fixed proportion.",
    ],
    tips: [
      "Keep the order consistent. 2:3 flour to sugar is not the same as 2:3 sugar to flour.",
      "Use the same units for every part before comparing. Convert 1 liter to 1,000 mL rather than writing 1:250.",
      "A ratio is not a fraction of the total. In 2:3, the first part is 2/5 (40%) of the whole, not 2/3.",
      "When splitting money in a ratio, add the parts first. Sharing 100 in the ratio 2:3 gives 40 and 60.",
    ],
  },
  "lcm-calculator": {
    howTo: [
      "Type two or more positive whole numbers into the box, separated by commas or spaces, for example 12, 18 or 4 6 10.",
      "Read the least common multiple (LCM) in the first result card. It updates as you type.",
      "Check the greatest common factor (GCF) in the second card. The two results are linked, so seeing both is a handy cross-check.",
      "Use the prime factorization list underneath to see why the answer is what it is, or to copy the steps into homework.",
    ],
    examples: [
      {
        title: "LCM of two and three numbers",
        body: [
          "Find the LCM of 12 and 18. Prime factorizations: 12 = 2^2 × 3 and 18 = 2 × 3^2. Take the highest power of each prime: 2^2 and 3^2. Multiply them: 4 × 9 = 36. The GCF is 2 × 3 = 6, and the check works: 12 × 18 ÷ 6 = 216 ÷ 6 = 36.",
          "Find the LCM of 4, 6 and 10. Factorizations: 4 = 2^2, 6 = 2 × 3, 10 = 2 × 5. Highest powers: 2^2, 3 and 5, so the LCM is 4 × 3 × 5 = 60. The GCF of the three numbers is 2.",
          "Add 1/4 + 1/6. The common denominator is the LCM of 4 and 6, which is 12. Then 1/4 = 3/12 and 1/6 = 2/12, so the sum is 5/12.",
          "Two buses leave a station together. One runs every 21 minutes and the other every 6 minutes. The LCM of 21 and 6 is 42, so they next leave together after 42 minutes.",
        ],
      },
    ],
    method: {
      heading: "How the least common multiple is found",
      formula: "LCM(a, b) = a × b ÷ GCF(a, b)",
      paragraphs: [
        "A multiple of a number is what you get by multiplying it by 1, 2, 3 and so on. The common multiples of a set of numbers are the values that appear in all of their lists, and the least common multiple is the smallest of them.",
        "The calculator uses the Euclidean algorithm to find the GCF of two numbers, then applies LCM = a × b ÷ GCF. For more than two numbers it folds the calculation: the LCM of the first two numbers, then the LCM of that result with the third, and so on.",
        "The prime factorization method gives the same answer. Break each number into primes and, for every prime, keep the highest exponent that appears in any of the numbers. Multiply the results together.",
      ],
    },
    useCases: [
      "Finding a common denominator to add or subtract fractions.",
      "Working out when repeating schedules, shifts, or maintenance cycles coincide.",
      "Solving school and exam problems on multiples and divisibility.",
      "Syncing gears, patterns or tiling lengths that repeat at different intervals.",
    ],
    tips: [
      "The LCM is never smaller than the largest number you enter. If your answer is smaller, something is wrong.",
      "If one number divides evenly into the other, the LCM is simply the larger number: LCM(5, 15) = 15.",
      "For two numbers with no common factor, such as 7 and 11, the LCM is their product, 77.",
      "Do not confuse LCM with GCF. Use the LCM for common denominators and the GCF for simplifying fractions.",
    ],
  },
  "gcf-calculator": {
    howTo: [
      "Type two or more positive whole numbers into the box, separated by commas or spaces, for example 48, 18 or 24 36 60.",
      "Read the greatest common factor (GCF) in the first result card. It updates as you type.",
      "For two numbers, follow the Euclidean algorithm steps to see how the answer was reached, and check the list of all common factors.",
      "Use the simplified fraction line to reduce the first two numbers to lowest terms in one step.",
    ],
    examples: [
      {
        title: "GCF of two and three numbers",
        body: [
          "Find the GCF of 48 and 18. Euclidean steps: 48 = 2 × 18 + 12, then 18 = 1 × 12 + 6, then 12 = 2 × 6 + 0. The last non-zero remainder is 6, so the GCF is 6. The common factors of 48 and 18 are 1, 2, 3 and 6.",
          "Find the GCF of 24, 36 and 60. Factorizations: 24 = 2^3 × 3, 36 = 2^2 × 3^2, 60 = 2^2 × 3 × 5. Take the lowest power of each shared prime: 2^2 and 3. Multiply: 4 × 3 = 12.",
          "Simplify 42/56. The GCF of 42 and 56 is 14, so 42 ÷ 14 = 3 and 56 ÷ 14 = 4. The simplified fraction is 3/4.",
          "A floor measures 120 cm by 84 cm and you want the largest square tiles with no cutting. The GCF of 120 and 84 is 12, so the tiles are 12 cm squares: 10 across and 7 down, 70 tiles in total.",
        ],
      },
    ],
    method: {
      heading: "How the greatest common factor is found",
      formula: "GCF(a, b) = GCF(b, a mod b), stopping when the remainder is 0",
      paragraphs: [
        "A factor of a number divides into it with no remainder. The common factors of a set of numbers are the factors they all share, and the greatest common factor is the largest of those.",
        "The calculator uses the Euclidean algorithm. Divide the larger number by the smaller one, replace the larger number with the smaller and the smaller with the remainder, and repeat until the remainder is 0. The last non-zero remainder is the GCF. For more than two numbers it folds the calculation: the GCF of the first two, then the GCF of that result with the third, and so on.",
        "The prime factorization method gives the same answer. Break each number into primes and, for every prime that all the numbers share, keep the lowest exponent. Multiply the results together. The LCM is linked by LCM(a, b) = a × b ÷ GCF(a, b).",
      ],
    },
    useCases: [
      "Simplifying fractions to lowest terms, such as 42/56 to 3/4.",
      "Reducing ratios, for example 48:18 to 8:3.",
      "Splitting items into the largest equal groups or cutting material into the largest equal pieces.",
      "Homework and exam problems on factors, divisibility and number theory.",
    ],
    tips: [
      "The GCF is never larger than the smallest number you enter. If your answer is bigger, something is wrong.",
      "If one number divides evenly into the other, the GCF is the smaller number: GCF(5, 15) = 5.",
      "Two numbers with a GCF of 1, such as 17 and 31, are called coprime, and a fraction made from them cannot be simplified.",
      "Do not confuse GCF with LCM. Use the GCF to simplify and the LCM to find common denominators.",
    ],
  },
  "proportion-calculator": {
    howTo: [
      "Enter any three of the four values A, B, C and D in the equation A / B = C / D.",
      "Leave the fourth box empty. The calculator treats it as the unknown and solves it as you type.",
      "Read the missing value in the result card, then check the formula line to see the cross-multiplication used.",
      "Use the cross-products check: A × D and B × C should be equal. Change any box to explore another scenario.",
    ],
    examples: [
      {
        title: "Solving for each position",
        body: [
          "Solve 3/4 = 15/x. Cross-multiply: x = (4 × 15) ÷ 3 = 60 ÷ 3 = 20. Check: 3 × 20 = 60 and 4 × 15 = 60.",
          "Solve 2/5 = x/45. Here x = (2 × 45) ÷ 5 = 90 ÷ 5 = 18. Check: 2/5 = 0.4 and 18/45 = 0.4.",
          "Solve x/8 = 9/12. Here x = (8 × 9) ÷ 12 = 72 ÷ 12 = 6. Check: 9/12 simplifies to 3/4 and 6/8 simplifies to 3/4.",
          "A recipe uses 250 g of flour for 4 servings. For 10 servings set 250/4 = x/10: x = (250 × 10) ÷ 4 = 2500 ÷ 4 = 625 g.",
          "A model is built at 1:50. A part measuring 3.2 cm on the model is 1/50 = 3.2/x, so x = (50 × 3.2) ÷ 1 = 160 cm in real life.",
        ],
      },
    ],
    method: {
      heading: "How a proportion is solved",
      formula: "A / B = C / D  →  A × D = B × C",
      paragraphs: [
        "A proportion states that two fractions are equal. Multiplying both sides by B × D removes the denominators and leaves A × D = B × C, the cross-product rule.",
        "To find the unknown, isolate it. A = (B × C) ÷ D, B = (A × D) ÷ C, C = (A × D) ÷ B and D = (B × C) ÷ A. The calculator picks the right formula for whichever box you leave empty.",
        "The method works because equal ratios describe the same rate. If 3 parts go with 4 parts, then 15 parts must go with 20, since both sides are multiplied by 5. Division by zero is undefined, so the divisor in each formula cannot be 0.",
      ],
    },
    useCases: [
      "Scaling recipes up or down for a different number of servings.",
      "Reading maps and scale models, or converting between drawing and real-world sizes.",
      "Finding the missing side of similar triangles and other similar shapes.",
      "Comparing unit prices and working out cost for a different quantity.",
    ],
    tips: [
      "Keep the same units in matching positions. If A and C are both grams, B and D must both be servings.",
      "Write the proportion with like quantities on the same side before you enter numbers, for example grams over servings on both sides.",
      "Use the cross-products check to catch typing mistakes: A × D must equal B × C.",
      "To simplify a single ratio instead of solving a proportion, use the Ratio Calculator.",
    ],
  },
  "mean-median-mode-calculator": {
    howTo: [
      "Type or paste your numbers into the box, separated by commas, spaces or new lines. Decimals and negative numbers work.",
      "Read the mean, median, mode and range in the result cards. The numbers update as you type.",
      "Check the sorted list underneath. The median is read from this list, so it is a quick way to confirm the result.",
      "Look at the count, sum, minimum and maximum to make sure every value you meant to include was read.",
    ],
    examples: [
      {
        title: "Odd, even and tied data sets",
        body: [
          "Data 4, 8, 6, 5, 3, 8, 9. Sorted: 3, 4, 5, 6, 8, 8, 9. Sum = 43 and count = 7, so mean = 43 ÷ 7 = 6.14. The middle (4th) value is 6, so median = 6. The value 8 appears twice, so mode = 8. Range = 9 − 3 = 6.",
          "Data 2, 4, 4, 6, 10, 12. The count is 6, an even number, so the median is the average of the 3rd and 4th values: (4 + 6) ÷ 2 = 5. Sum = 38, so mean = 38 ÷ 6 = 6.33. Mode = 4 and range = 12 − 2 = 10.",
          "Data 1, 2, 2, 3, 3, 4. Both 2 and 3 appear twice, so the modes are 2 and 3. Sum = 15, so mean = 15 ÷ 6 = 2.5, and median = (2 + 3) ÷ 2 = 2.5.",
          "Test scores 72, 85, 90, 85, 68. Sorted: 68, 72, 85, 85, 90. Sum = 400, so mean = 400 ÷ 5 = 80. Median = 85 and mode = 85. Range = 90 − 68 = 22.",
        ],
      },
    ],
    method: {
      heading: "How mean, median and mode are found",
      formula: "mean = sum ÷ count  |  median = middle of sorted list  |  mode = most frequent value",
      paragraphs: [
        "The mean adds every value and divides by the number of values. It uses all of the data, which makes it sensitive to outliers: one very large number can pull the mean far from the typical value.",
        "The median needs the data sorted. With n values and n odd, it is the value at position (n + 1) ÷ 2. With n even, it is the average of the values at positions n ÷ 2 and n ÷ 2 + 1. Because it only depends on the middle, it resists outliers.",
        "The mode counts how often each value occurs and reports the highest count. A set can have one mode, several modes, or none when every value appears exactly once. The range, largest minus smallest, adds a simple measure of spread.",
      ],
    },
    useCases: [
      "Averaging test scores, then checking the median to see the typical student.",
      "Summarising survey answers, prices or measurements in a report.",
      "Finding the most common shoe size, order quantity or rating with the mode.",
      "Checking homework for statistics and maths classes.",
    ],
    tips: [
      "Report the median instead of the mean when a few values are far larger or smaller than the rest, such as incomes.",
      "Make sure all numbers use the same unit before pasting them in.",
      "A data set with no repeated values has no mode. That is a correct result, not an error.",
      "For spread around the mean, use the Standard Deviation Calculator.",
    ],
  },
  "slope-calculator": {
    howTo: [
      "Type the coordinates of the first point into x₁ and y₁, and the second point into x₂ and y₂. Decimals and negative numbers work.",
      "Read the slope in the first result card. When both differences are whole numbers or short decimals, the simplified fraction is shown underneath.",
      "Check the equation card for the line in slope-intercept form, y = mx + b, and the angle card for the slope in degrees.",
      "Use the lines below the cards to follow the working: the rise and run, the y-intercept, the grade as a percentage, the distance between the points and the midpoint.",
    ],
    examples: [
      {
        title: "A rising line and a falling line",
        body: [
          "Points (1, 2) and (4, 8). The rise is 8 − 2 = 6 and the run is 4 − 1 = 3, so m = 6 ÷ 3 = 2. The y-intercept is b = 2 − 2 × 1 = 0, so the equation is y = 2x. The angle is arctan(2) = 63.4349°, the grade is 200%, the distance is √(3² + 6²) = √45 ≈ 6.7082 and the midpoint is (2.5, 5).",
          "Points (−2, 5) and (6, 1). The rise is 1 − 5 = −4 and the run is 6 − (−2) = 8, so m = −4 ÷ 8 = −1/2 = −0.5. The y-intercept is b = 5 − (−0.5 × −2) = 5 − 1 = 4, giving y = −0.5x + 4. The negative slope means the line falls from left to right; its angle is −26.5651°, the distance is √(8² + 4²) = √80 ≈ 8.9443 and the midpoint is (2, 3).",
        ],
        code: "(1, 2) → (4, 8):   m = 6 / 3  = 2     y = 2x\n(-2, 5) → (6, 1):  m = -4 / 8 = -0.5  y = -0.5x + 4",
      },
      {
        title: "Vertical lines and real-world grades",
        body: [
          "Points (3, 7) and (3, −2). The run is 3 − 3 = 0, so the slope would be −9 ÷ 0, which is undefined. The line is vertical and its equation is x = 3. The distance between the points is simply 9.",
          "A road climbs 15 m over a horizontal distance of 300 m. Treat it as the points (0, 0) and (300, 15): m = 15 ÷ 300 = 0.05. As a grade that is 0.05 × 100 = 5%, and as an angle it is arctan(0.05) ≈ 2.8624°. Grades are almost always quoted as percentages, so a 5% road is far gentler than a 5° one.",
        ],
      },
    ],
    method: {
      heading: "How slope is calculated",
      formula: "m = (y₂ − y₁) / (x₂ − x₁)   ·   b = y₁ − m·x₁   ·   angle = arctan(m)",
      paragraphs: [
        "Slope compares how far a line moves up or down (the rise) with how far it moves across (the run). Subtract the y-values to get the rise and the x-values to get the run, then divide. The order of the points does not matter as long as you subtract in the same order for both: (2 − 8) ÷ (1 − 4) is also 2.",
        "Once m is known, the y-intercept follows from y = mx + b. Substitute either point and solve for b, which gives b = y₁ − m × x₁. That is where the line crosses the y-axis.",
        "To describe steepness in other ways, the calculator converts m to an angle with arctan and to a grade by multiplying by 100%. The distance uses the Pythagorean theorem, √(run² + rise²), and the midpoint averages the coordinates. If the run is 0 the line is vertical and the slope is undefined; if the rise is 0 the line is horizontal and the slope is 0.",
      ],
    },
    useCases: [
      "Checking algebra and coordinate-geometry homework, including slope-intercept form.",
      "Working out road, path and ramp grades, for example comparing a ramp against an accessibility limit.",
      "Finding the rate of change between two data points, such as price per unit or distance per hour.",
      "Estimating roof pitch or the incline of a driveway from two measured heights.",
    ],
    tips: [
      "Subtract in the same order on top and bottom. Mixing y₂ − y₁ with x₁ − x₂ flips the sign of the answer.",
      "Watch double negatives: 6 − (−2) is 8, not 4. Most slope mistakes come from this step.",
      "Do not confuse grade and angle. A 100% grade is a 45° angle, not a vertical wall.",
      "Undefined is a valid answer for a vertical line. It is not the same as a slope of 0, which is a flat line.",
      "To scale a rate up to a new quantity, the Proportion Calculator is a quicker fit than writing out a line.",
    ],
  },
  "pythagorean-theorem-calculator": {
    howTo: [
      "Choose what you want to find: the hypotenuse c, side a or side b. The hypotenuse is the longest side, opposite the right angle; a and b are the two legs that form the right angle.",
      "Type the two sides you know. Decimals work, and any unit is fine as long as both sides use the same one. The answer is in that same unit.",
      "Read the missing side in the first result card. If it is not a whole number, it is rounded to four decimal places.",
      "Check the other cards for the two acute angles in degrees, the area and the perimeter, and follow the step-by-step working underneath to see exactly how the answer was reached.",
    ],
    examples: [
      {
        title: "Finding the hypotenuse",
        body: [
          "Legs a = 3 and b = 4. Square them: 3² = 9 and 4² = 16. Add: 9 + 16 = 25. Take the square root: c = √25 = 5. This is the classic 3-4-5 triangle. Its area is 3 × 4 ÷ 2 = 6, its perimeter is 3 + 4 + 5 = 12, and its angles are A = arctan(3 ÷ 4) ≈ 36.8699° and B = arctan(4 ÷ 3) ≈ 53.1301°, which add up to 90°.",
          "Legs a = 7 and b = 10 do not give a whole number. 7² + 10² = 49 + 100 = 149, so c = √149 ≈ 12.2066. The area is 7 × 10 ÷ 2 = 35 and the perimeter is 7 + 10 + 12.2066 ≈ 29.2066.",
        ],
        code: "a = 3, b = 4:   c² = 9 + 16 = 25     c = 5\na = 7, b = 10:  c² = 49 + 100 = 149  c ≈ 12.2066",
      },
      {
        title: "Finding a missing leg",
        body: [
          "Hypotenuse c = 13 and leg a = 5. Square both: 13² = 169 and 5² = 25. Subtract: 169 − 25 = 144. Take the square root: b = √144 = 12. That is the 5-12-13 triple, with an area of 5 × 12 ÷ 2 = 30 and a perimeter of 5 + 12 + 13 = 30.",
          "A 12 ft ladder stands with its foot 3 ft from a wall. The ladder is the hypotenuse, so the height it reaches is √(12² − 3²) = √(144 − 9) = √135 ≈ 11.619 ft. The angle between the ladder and the ground is arccos(3 ÷ 12) ≈ 75.5225°, close to the 75° that ladder safety guides recommend.",
        ],
        code: "c = 13, a = 5:  b² = 169 − 25 = 144  b = 12\nc = 12, a = 3:  b² = 144 − 9 = 135   b ≈ 11.619",
      },
      {
        title: "Screen sizes and room diagonals",
        body: [
          "TVs and monitors are sold by their diagonal. A 55-inch 16:9 screen has sides in the ratio 16 : 9, whose diagonal is √(16² + 9²) = √337 ≈ 18.3576 units. Scaling to 55 inches gives a width of 55 × 16 ÷ 18.3576 ≈ 47.9367 in and a height of 55 × 9 ÷ 18.3576 ≈ 26.9644 in.",
          "To check that a 12 ft × 16 ft room or slab is square, measure the diagonal. It should be √(12² + 16²) = √(144 + 256) = √400 = 20 ft exactly; if it is not, the corners are not at 90°.",
        ],
      },
    ],
    method: {
      heading: "How the Pythagorean theorem works",
      formula: "a² + b² = c²   ·   c = √(a² + b²)   ·   a = √(c² − b²)   ·   b = √(c² − a²)",
      paragraphs: [
        "In a right triangle, if you draw a square on each side, the area of the square on the hypotenuse equals the combined area of the squares on the two legs. Written with side lengths, that is a² + b² = c².",
        "To find the hypotenuse, add the squares of the legs and take the square root. To find a leg, subtract the square of the known leg from the square of the hypotenuse and take the square root. Because the hypotenuse is always the longest side, c² − a² must be positive; if it is not, the measurements cannot form a right triangle and the calculator shows an error.",
        "The extra results use basic trigonometry and geometry. Angle A, opposite side a, is arctan(a ÷ b); angle B is arctan(b ÷ a); the third angle is 90°. The area of a right triangle is half the product of the legs, a × b ÷ 2, and the perimeter is a + b + c.",
      ],
    },
    useCases: [
      "Checking geometry and trigonometry homework, including Pythagorean triples and word problems.",
      "DIY and construction: ladder reach, roof rafter length, stair stringers and checking that corners are square with the 3-4-5 method.",
      "Working out a screen's width and height from its diagonal size and aspect ratio.",
      "Finding the straight-line distance between two points on a map or grid, where the horizontal and vertical offsets are the legs.",
    ],
    tips: [
      "Make sure the side you call c really is the hypotenuse, the one opposite the right angle. Putting a leg in as c is the most common mistake.",
      "Square first, then add or subtract, then take the root. √(3² + 4²) is 5, but 3 + 4 is 7: you cannot add the sides directly.",
      "Use the same unit for every side. Convert inches to centimetres (or feet to inches) before you start, for example with the CM to Inches converter.",
      "Only use a² + b² = c² for right triangles. If no angle is 90°, you need the law of cosines instead.",
      "For the distance between two coordinates, the Slope Calculator applies the same theorem and also gives the slope and midpoint.",
    ],
  },
  "square-footage-calculator": {
    howTo: [
      "Choose the unit you measured in: feet, feet + inches, inches, yards, meters or centimeters. Every dimension you enter uses that unit, and the result is always given in square feet plus square meters, square yards, square inches and acres.",
      "Pick a shape for the first area. Rectangles and squares need a length and a width, circles need the diameter, and triangles need the base and the perpendicular height.",
      "For L-shaped rooms, open-plan spaces or a whole floor, press Add another area and enter each part separately. The calculator adds every area together and shows the working line by line.",
      "Optionally enter a waste percentage to cover offcuts and a price per square foot. The cost card multiplies the total (including waste) by your price so you can budget for flooring, paint, sod or tiles.",
    ],
    examples: [
      {
        title: "A rectangular room, with waste and cost",
        body: [
          "A bedroom measures 12 ft by 15 ft. Its area is 12 × 15 = 180 sq ft. In other units that is 180 × 0.09290304 = 16.7225 m², 180 ÷ 9 = 20 sq yd and 180 × 144 = 25,920 sq in.",
          "Laminate flooring costs $4.50 per sq ft and you want 10% extra for cuts. 180 × 1.10 = 198 sq ft to buy, and 198 × $4.50 = $891.00.",
        ],
        code: "12 ft × 15 ft = 180 sq ft  (16.7225 m², 20 sq yd)\n180 × 1.10 = 198 sq ft      198 × $4.50 = $891.00",
      },
      {
        title: "Feet and inches, and an L-shaped room",
        body: [
          "A kitchen is 10 ft 6 in by 12 ft 3 in. Convert the inches to feet first: 6 ÷ 12 = 0.5 and 3 ÷ 12 = 0.25, so the sides are 10.5 ft and 12.25 ft. The area is 10.5 × 12.25 = 128.625 sq ft, which is 128.625 ÷ 9 ≈ 14.2917 sq yd or about 11.9497 m².",
          "An L-shaped living room splits into a 20 × 12 ft rectangle and a 10 × 8 ft rectangle. That is 240 + 80 = 320 sq ft. With 10% waste you need 320 × 1.10 = 352 sq ft, and if a box of flooring covers 22 sq ft you need 352 ÷ 22 = 16 boxes.",
        ],
        code: "10.5 ft × 12.25 ft = 128.625 sq ft\n20 × 12 + 10 × 8 = 240 + 80 = 320 sq ft   → 352 sq ft with 10% waste",
      },
      {
        title: "Circles, triangles and metric measurements",
        body: [
          "A round patio is 10 ft across. Its radius is 10 ÷ 2 = 5 ft, so the area is π × 5² = π × 25 ≈ 78.5398 sq ft. A triangular garden bed with a 12 ft base and a 9 ft height is 12 × 9 ÷ 2 = 54 sq ft.",
          "A room measured in meters as 4 m × 5 m is 20 m². Dividing by 0.09290304 gives about 215.2782 sq ft. You get the same answer by converting each side to feet first (4 ÷ 0.3048 ≈ 13.1234 ft and 5 ÷ 0.3048 ≈ 16.4042 ft) and multiplying.",
        ],
      },
    ],
    method: {
      heading: "How square footage is calculated",
      formula: "Rectangle: L × W   ·   Circle: π × (D ÷ 2)²   ·   Triangle: B × H ÷ 2   ·   1 m² = 10.7639 sq ft",
      paragraphs: [
        "Square footage is simply area measured in square feet: the number of 1 ft × 1 ft squares that would cover a surface. For a rectangle or square it is length times width. For a circle it is π times the radius squared, and for a triangle it is half the base times the height.",
        "Every dimension is converted to feet before multiplying, so mixed inputs come out right. One inch is 1/12 ft, one yard is 3 ft, one meter is 1 ÷ 0.3048 ≈ 3.2808 ft and one centimeter is 1 ÷ 30.48 ft. Irregular spaces are handled by breaking them into simple shapes and adding the areas.",
        "The total is then converted to other units: square meters (× 0.09290304), square yards (÷ 9), square inches (× 144) and acres (÷ 43,560). A waste percentage multiplies the total by (1 + waste ÷ 100), and the cost is that adjusted total times your price per square foot.",
      ],
    },
    useCases: [
      "Measuring rooms before buying flooring, carpet, tile, underlay or paint for ceilings.",
      "Comparing listings, rents or renovation quotes that are priced per square foot or per square meter.",
      "Planning patios, decks, lawns, sod, artificial turf and garden beds, including round and triangular areas.",
      "Estimating material and labor costs for contractors, cleaners and home-improvement projects.",
    ],
    tips: [
      "Measure each wall at floor level to the nearest inch and round up slightly; it is better to have a little left over than to run short.",
      "Do not add feet and inches as if inches were decimals: 10 ft 6 in is 10.5 ft, not 10.6 ft. Use the Feet + inches unit to avoid this mistake.",
      "For odd shapes, split the space into rectangles, triangles and circles rather than guessing an average length.",
      "Remember that square feet and feet are different: doubling both sides of a room multiplies its area by four, not two.",
      "For land and large lots, the Acres to Square Feet converter is a quicker way to switch between acres and square feet.",
    ],
  },
  "roofing-calculator": {
    howTo: [
      "Choose how to enter the size. Length × width is easiest for a rectangular house: type the building length and width in feet plus the eave overhang on each side, and the calculator adds the overhang to both ends. If you already know the footprint area including overhangs (for example from a plan or satellite measurement), switch to Footprint area and type it in square feet.",
      "Enter the roof pitch as the rise in inches for every 12 inches of horizontal run, or tap one of the common pitch buttons such as 4/12, 6/12 or 12/12. A flat roof is 0/12.",
      "Set a waste percentage. Around 10% suits a simple gable roof; use 15% or more for hips, valleys, dormers and other roofs that need a lot of cutting.",
      "Check the bundles per square for your shingle (3 for most asphalt shingles) and, if you want a budget, enter a price per square. The results show the roof area, squares, bundles to buy, the estimated cost and every step of the working.",
    ],
    examples: [
      {
        title: "A gable roof at 6/12 with overhangs, waste and cost",
        body: [
          "A house measures 38 ft by 28 ft and the eaves overhang 1 ft on every side. The footprint of the roof is (38 + 2) × (28 + 2) = 40 × 30 = 1,200 sq ft.",
          "The pitch is 6/12, so the pitch factor is √(1 + (6 ÷ 12)²) = √1.25 ≈ 1.118034. The sloped roof surface is 1,200 × 1.118034 ≈ 1,341.64 sq ft, or about 13.4164 squares (about 124.64 m²).",
          "Adding 10% waste gives 1,341.64 × 1.10 ≈ 1,475.80 sq ft, which is 14.7580 squares. At 3 bundles per square that is 14.7580 × 3 ≈ 44.27, so you buy 45 bundles. At an installed price of $450 per square the estimate is 14.7580 × $450 ≈ $6,641.12.",
        ],
        code: "Footprint: 40 × 30 = 1,200 sq ft      Factor 6/12 = 1.118034\nRoof area: 1,200 × 1.118034 = 1,341.64 sq ft\n+10% waste: 1,475.80 sq ft = 14.7580 squares → 45 bundles → $6,641.12 at $450/square",
      },
      {
        title: "A steep 12/12 hip roof",
        body: [
          "A 60 ft by 30 ft footprint (overhangs included) is 60 × 30 = 1,800 sq ft. A 12/12 pitch rises 12 in for every 12 in of run, which is a 45° slope, and its factor is √(1 + 1²) = √2 ≈ 1.414214.",
          "The roof surface is 1,800 × 1.414214 ≈ 2,545.58 sq ft. Because a hip roof needs more cuts, use 15% waste: 2,545.58 × 1.15 ≈ 2,927.42 sq ft, or 29.2742 squares. At 3 bundles per square, 29.2742 × 3 ≈ 87.82, so you need 88 bundles.",
        ],
        code: "1,800 × 1.414214 = 2,545.58 sq ft\n× 1.15 = 2,927.42 sq ft = 29.2742 squares → 88 bundles",
      },
      {
        title: "Measuring pitch on a shed or garage",
        body: [
          "You hold a level against the rafter of a 20 ft by 15 ft shed, mark 12 in along the level and measure 4 in straight up to the roof. That is a 4/12 pitch, which works out to about 18.43°, with a factor of √(1 + (4 ÷ 12)²) ≈ 1.054093.",
          "The footprint is 20 × 15 = 300 sq ft, so the roof surface is 300 × 1.054093 ≈ 316.23 sq ft. With 10% waste that is about 347.85 sq ft, or 3.4785 squares. At 3 bundles per square, 3.4785 × 3 ≈ 10.44, so buy 11 bundles.",
        ],
      },
    ],
    method: {
      heading: "How roof area and roofing squares are calculated",
      formula: "Roof area = footprint × √(1 + (rise ÷ 12)²)   ·   Squares = roof area × (1 + waste ÷ 100) ÷ 100   ·   Bundles = ⌈squares × bundles per square⌉",
      paragraphs: [
        "A sloped roof covers more surface than the flat ground beneath it. If the roof rises a given number of inches for every 12 inches of run, each sloped section is the hypotenuse of a right triangle with sides 12 and the rise. By the Pythagorean theorem its length is √(12² + rise²), so the surface is longer than its flat projection by the factor √(1 + (rise ÷ 12)²). Multiplying the footprint (including overhangs) by this pitch factor gives the true roof area.",
        "The same factor works for gable, hip and shed roofs, as long as every plane has the same pitch. Different roof shapes change how much cutting and waste there is, not the basic surface area. For roofs with sections at different pitches, calculate each section separately and add the results.",
        "Roofing materials are sold by the square, which is 100 sq ft. The calculator adds your waste percentage, divides by 100 to get squares, and multiplies by the bundles per square before rounding up to whole bundles, because you cannot buy part of a bundle. The cost is the squares including waste multiplied by your price per square. The pitch angle shown is arctan(rise ÷ 12), converted to degrees.",
      ],
    },
    useCases: [
      "Estimating shingles, underlayment and other materials before a reroof or a new build.",
      "Checking a roofing contractor's quote, which is usually given per square or as a total for a number of squares.",
      "Budgeting for garages, sheds, porches and extensions, including steep or low-slope roofs.",
      "Comparing the cost of materials, such as asphalt shingles against metal or tile, using different prices per square.",
    ],
    tips: [
      "Always include the eave and gable overhangs. Measuring only the walls of the house can understate the roof by 10% or more.",
      "Do not multiply by the pitch angle in degrees. Use the rise per 12 in of run, or let the calculator convert the pitch for you; 6/12 is about 26.57°, not 6°.",
      "Round bundles up, not down, and keep a spare bundle for future repairs; shingle colors change between production runs.",
      "Ridge caps, starter strips and drip edge are measured in linear feet and are usually bought separately from the field shingles.",
      "If you measure the roof surface directly on the slope, do not apply the pitch factor again. Use Footprint area with a 0/12 pitch, or enter the sloped measurements as the length and width.",
      "For the flat floor area of rooms instead of the roof, use the Square Footage Calculator, and for rise-over-run between two points use the Slope Calculator.",
    ],
  },
  "gravel-calculator": {
    howTo: [
      "Pick the shape of the area. Rectangle suits most driveways, paths and patios: enter the length and width in feet. Use Circle for round beds or fire-pit surrounds and enter the diameter, or choose Known area if you already have the square footage, for example from the Square Footage Calculator.",
      "Enter the depth of gravel in inches, or tap a common depth such as 2, 3, 4 or 6 in. Use the finished depth you want after the gravel has been raked and compacted.",
      "Set the extra percentage for compaction and waste. About 10% is a sensible default; use less for a small decorative bed and more for uneven ground or a driveway that will be compacted with a plate compactor.",
      "Check the density. 1.4 tons per cubic yard is a common figure for gravel; tap a preset or type your supplier's number. Optionally enter a price and choose whether it is per ton or per cubic yard to see the cost. The results show cubic yards, cubic feet, cubic meters, tons, pounds and metric tonnes, with the full working underneath.",
    ],
    examples: [
      {
        title: "A 20 ft by 10 ft patio base, 4 inches deep",
        body: [
          "The area is 20 × 10 = 200 sq ft. Four inches is 4 ÷ 12 ≈ 0.3333 ft, so the volume is 200 × 0.3333 ≈ 66.67 cubic feet. Dividing by 27 gives 66.6667 ÷ 27 ≈ 2.4691 cubic yards.",
          "Adding 10% for compaction and waste gives 2.4691 × 1.10 ≈ 2.7160 cubic yards, which is about 73.33 cubic feet or 2.08 m³.",
          "At a typical 1.4 tons per cubic yard the gravel weighs 2.7160 × 1.4 ≈ 3.80 tons, about 7,605 lb or 3.45 metric tonnes. If the yard charges $45 per ton, the estimate is 3.8025 × $45 ≈ $171.11.",
        ],
        code: "Area: 20 × 10 = 200 sq ft\nVolume: 200 × (4 ÷ 12) = 66.6667 ft³ ÷ 27 = 2.4691 yd³\n+10%: 2.7160 yd³ × 1.4 t/yd³ = 3.8025 tons → $171.11 at $45/ton",
      },
      {
        title: "A gravel driveway, 120 ft long and 10 ft wide, 6 inches deep",
        body: [
          "The area is 120 × 10 = 1,200 sq ft. At 6 in (0.5 ft) deep the volume is 1,200 × 0.5 = 600 cubic feet, and 600 ÷ 27 ≈ 22.2222 cubic yards.",
          "With 10% extra that becomes 22.2222 × 1.10 ≈ 24.4444 cubic yards. At 1.4 tons per yard the order is 24.4444 × 1.4 ≈ 34.22 tons. At $30 per ton delivered, the gravel costs about 34.2222 × $30 ≈ $1,026.67.",
          "Without the extra allowance you would have ordered only 22.2222 × 1.4 ≈ 31.11 tons, about 3.1 tons short once the stone is compacted.",
        ],
        code: "1,200 sq ft × 0.5 ft = 600 ft³ = 22.2222 yd³\n× 1.10 = 24.4444 yd³ × 1.4 = 34.2222 tons → $1,026.67 at $30/ton",
      },
      {
        title: "A round bed 12 ft across, 3 inches of pea gravel",
        body: [
          "The area of a circle is π × (diameter ÷ 2)², so π × 6² ≈ 113.10 sq ft. At 3 in (0.25 ft) deep the volume is 113.0973 × 0.25 ≈ 28.27 cubic feet, or 28.2743 ÷ 27 ≈ 1.0472 cubic yards.",
          "With 10% extra that is about 1.1519 cubic yards (31.10 cubic feet). In 0.5 cu ft bags that would be 31.1018 ÷ 0.5 ≈ 62.2, so 63 bags; bought loose at 1.4 tons per yard it is about 1.61 tons.",
        ],
      },
    ],
    method: {
      heading: "How gravel volume and tonnage are calculated",
      formula: "Cubic yards = length × width × (depth in inches ÷ 12) ÷ 27 × (1 + extra ÷ 100)   ·   Tons = cubic yards × density (tons per cubic yard)",
      paragraphs: [
        "Gravel is a volume problem. First find the surface area in square feet: length × width for a rectangle, π × (diameter ÷ 2)² for a circle, or the area you already know. Then multiply by the depth converted to feet, which means dividing the depth in inches by 12. The result is the volume in cubic feet.",
        "Bulk gravel is sold by the cubic yard, and one cubic yard is 3 ft × 3 ft × 3 ft = 27 cubic feet, so the calculator divides cubic feet by 27. It then multiplies by 1 plus your extra percentage to allow for settling, compaction and spillage. Cubic meters are shown using 1 cubic yard = 0.764555 m³.",
        "Many quarries sell by weight instead. Weight is volume × density, and gravel typically weighs about 1.4 US tons (2,800 lb) per cubic yard, with common figures between about 1.3 and 1.5 tons depending on the type of stone, its size and how wet it is. Tons here are US short tons of 2,000 lb; metric tonnes are tons × 0.907185. The cost is tons × your price per ton, or cubic yards × your price per yard.",
      ],
    },
    useCases: [
      "Ordering crushed stone or gravel for a new driveway, or a top-up layer for an existing one.",
      "Estimating base material for patios, paver bases, shed pads and walkways.",
      "Working out how many bags of pea gravel or decorative stone a garden bed, path or fire-pit area needs.",
      "Comparing a supplier's price per ton with another's price per cubic yard for the same job.",
    ],
    tips: [
      "Enter the depth in inches, not feet. Typing 4 as feet instead of inches would give an answer 12 times too big.",
      "Do not forget to divide by 27 when going from cubic feet to cubic yards; dividing by 3 or 9 is a common slip.",
      "Ask your supplier for the weight per cubic yard of the exact product. Washed pea gravel, crushed limestone and wet stone do not weigh the same, and the difference adds up on large orders.",
      "Most delivery trucks have a minimum and maximum load, so round your order up to what the supplier actually sells rather than ordering an exact decimal.",
      "For deep driveways, calculate each layer separately (for example a coarse base and a finer top layer) because the stone and its density are usually different.",
      "Measure irregular areas as several rectangles or use the Square Footage Calculator to add them up, then enter the total with Known area.",
    ],
  },
  "cubic-feet-calculator": {
    howTo: [
      "Choose the shape. Box / room suits crates, rooms, trenches, raised beds and storage units: enter the length, width and height. Cylinder suits tanks, pipes, barrels and round planters: enter the diameter and height. Convert a volume turns cubic inches, cubic yards, cubic meters or liters into cubic feet.",
      "Pick the unit you measured in: feet, inches, yards, meters or centimeters. All the measurements for one shape must use the same unit; the calculator converts them to feet for you.",
      "Enter the quantity if you have several identical items, such as 12 identical boxes, and the total volume is multiplied for you.",
      "Read the result in cubic feet, with the same volume in cubic inches, cubic yards, cubic meters, liters and US gallons. The working line underneath shows exactly how the figure was reached so you can check it by hand.",
    ],
    examples: [
      {
        title: "A box 10 ft long, 8 ft wide and 6 ft high",
        body: [
          "Multiply the three dimensions: 10 × 8 × 6 = 480 cubic feet.",
          "Dividing by 27 gives 480 ÷ 27 ≈ 17.7778 cubic yards. Multiplying by 0.028316846592 gives about 13.5921 cubic meters, which is 13,592.09 liters or about 3,590.65 US gallons.",
        ],
        code: "10 × 8 × 6 = 480 ft³\n480 ÷ 27 = 17.7778 yd³\n480 × 0.0283168 = 13.5921 m³",
      },
      {
        title: "A round tank 4 ft across and 3 ft high",
        body: [
          "The radius is half the diameter, 2 ft, so the volume is π × 2² × 3 = 12π ≈ 37.6991 cubic feet.",
          "That is 37.6991 ÷ 27 ≈ 1.3963 cubic yards, and at 7.4805 US gallons per cubic foot the tank holds about 282.01 gallons.",
        ],
        code: "π × 2² × 3 = 37.6991 ft³\n37.6991 ÷ 27 = 1.3963 yd³\n37.6991 × 7.4805 = 282.01 US gal",
      },
      {
        title: "A refrigerator measured in inches: 30 × 28 × 66",
        body: [
          "In inches the volume is 30 × 28 × 66 = 55,440 cubic inches. A cubic foot is 12 × 12 × 12 = 1,728 cubic inches, so 55,440 ÷ 1,728 ≈ 32.0833 cubic feet.",
          "That equals about 0.9085 cubic meters. Appliance labels quote interior capacity, which is smaller than this outside volume.",
        ],
        code: "30 × 28 × 66 = 55,440 in³\n55,440 ÷ 1,728 = 32.0833 ft³\n32.0833 × 0.0283168 = 0.9085 m³",
      },
      {
        title: "A space measured in meters: 5 × 3 × 2.5",
        body: [
          "In meters the volume is 5 × 3 × 2.5 = 37.5 cubic meters. One cubic meter is about 35.3147 cubic feet, so the space is 37.5 × 35.3147 ≈ 1,324.30 cubic feet.",
        ],
        code: "5 × 3 × 2.5 = 37.5 m³\n37.5 × 35.3147 = 1,324.30 ft³",
      },
    ],
    method: {
      heading: "How cubic feet are calculated",
      paragraphs: [
        "Volume is the amount of three-dimensional space inside a shape. For a box (a rectangular prism) it is length × width × height. If all three are in feet the answer is already in cubic feet, because feet × feet × feet is cubic feet.",
        "When you measure in other units, convert each length to feet first, or convert the finished volume. One inch is 1/12 ft, so a cubic foot is 1,728 cubic inches. One yard is 3 ft, so a cubic yard is 27 cubic feet. One meter is 1 ÷ 0.3048 ≈ 3.2808 ft, so a cubic meter is about 35.3147 cubic feet, and one cubic foot is exactly 0.028316846592 cubic meters, or 28.3168 liters.",
        "A cylinder's volume is the area of its circular end times its height: π × radius² × height, where the radius is half the diameter. A US gallon is defined as 231 cubic inches, so one cubic foot holds 1,728 ÷ 231 ≈ 7.4805 gallons.",
      ],
      formula: "Box: V = L × W × H\nCylinder: V = π × (d ÷ 2)² × H\n1 yd³ = 27 ft³ · 1 ft³ = 1,728 in³ = 0.0283168 m³ = 28.3168 L",
    },
    useCases: [
      "Sizing a moving truck, storage unit, shipping container or freight shipment, which are all priced or rated by cubic feet.",
      "Estimating the volume of a room to choose an air conditioner, heater, ventilation fan or air purifier.",
      "Working out how much soil, mulch, sand or concrete fills a raised bed, trench or form, before converting to cubic yards or bags.",
      "Comparing appliance capacities, such as refrigerators, freezers and washing machines, or checking whether an item fits in a space.",
      "Finding the capacity of a water tank, barrel or pipe in cubic feet, liters or gallons.",
    ],
    tips: [
      "Use the same unit for every measurement. Mixing feet and inches in one box is the most common cause of wrong answers; convert 6 ft 3 in to 6.25 ft first.",
      "Do not confuse cubic feet with square feet. Square feet measure a flat area; cubic feet add the third dimension of height or depth.",
      "For irregular spaces, split them into simple boxes and cylinders, calculate each, and add the results.",
      "Round up when you are buying materials, and add 5–10% for settling and waste with loose fill such as soil or gravel.",
      "For gravel, tons or cost, use the Gravel Calculator, and use the Square Footage Calculator when you only need the flat area.",
    ],
  },
  "cubic-yard-calculator": {
    howTo: [
      "Choose the shape of the area. Rectangle / slab suits patios, driveways, garden beds, trenches and concrete slabs: enter the length, width and depth. Circle suits round beds, tree rings and circular pads: enter the diameter and depth. Triangle handles corner beds and wedge-shaped pours: enter the base, the triangle's height and the depth. Convert a volume turns cubic feet, cubic inches, cubic meters, liters or US gallons into cubic yards.",
      "Set the length / width unit (feet, inches, yards, meters or centimeters) and, separately, the depth unit. Landscaping and concrete depths are usually given in inches while the area is measured in feet, so the depth defaults to inches.",
      "Optionally add an extra percentage for waste, spillage and uneven ground, a material density in tons per cubic yard to get the weight, a price per cubic yard for a cost estimate, and a bag size in cubic feet to see how many bags to buy.",
      "Read the result in cubic yards, rounded up to the nearest quarter yard for ordering, with the same amount in cubic feet, cubic meters, liters and US gallons. The working box lists each step so you can check the figure by hand.",
    ],
    examples: [
      {
        title: "Mulch for a 20 × 10 ft bed, 4 inches deep",
        body: [
          "Convert the depth: 4 in ÷ 12 = 0.3333 ft. The area is 20 × 10 = 200 sq ft, so the volume is 200 × 0.3333 ≈ 66.6667 cubic feet.",
          "Divide by 27: 66.6667 ÷ 27 ≈ 2.4691 cubic yards. Adding 10% extra gives 2.4691 × 1.1 ≈ 2.7160 cubic yards, so you would order 2.75 cubic yards.",
          "That is about 2.4691 × 0.7646 ≈ 1.8878 cubic meters, or roughly 1,887.79 liters, before the extra allowance.",
        ],
        code: "4 in ÷ 12 = 0.3333 ft\n20 × 10 × 0.3333 = 66.6667 ft³\n66.6667 ÷ 27 = 2.4691 yd³\n2.4691 × 1.10 = 2.7160 yd³ → order 2.75 yd³",
      },
      {
        title: "Concrete for a 12 × 10 ft slab, 6 inches thick",
        body: [
          "The thickness is 6 in ÷ 12 = 0.5 ft, so the volume is 12 × 10 × 0.5 = 60 cubic feet, which is 60 ÷ 27 ≈ 2.2222 cubic yards.",
          "With 5% extra for waste, 2.2222 × 1.05 ≈ 2.3333 cubic yards, which rounds up to 2.5 cubic yards. At $140 per cubic yard that is about $326.67, and at about 2 tons per cubic yard the concrete weighs roughly 4.6667 tons.",
        ],
        code: "12 × 10 × 0.5 = 60 ft³\n60 ÷ 27 = 2.2222 yd³\n2.2222 × 1.05 = 2.3333 yd³ → order 2.5 yd³\n2.3333 × $140 = $326.67",
      },
      {
        title: "A round bed 12 ft across, 3 inches deep, bought in 2 cu ft bags",
        body: [
          "The radius is 6 ft, so the area is π × 6² ≈ 113.0973 sq ft. At 3 in (0.25 ft) deep the volume is 113.0973 × 0.25 ≈ 28.2743 cubic feet.",
          "In cubic yards that is 28.2743 ÷ 27 ≈ 1.0472. In 2 cubic foot bags you need 28.2743 ÷ 2 ≈ 14.14, so 15 bags.",
        ],
        code: "π × 6² = 113.0973 ft²\n113.0973 × 0.25 = 28.2743 ft³\n28.2743 ÷ 27 = 1.0472 yd³\n28.2743 ÷ 2 = 14.14 → 15 bags",
      },
      {
        title: "A triangular corner 10 ft × 6 ft, 6 inches deep",
        body: [
          "The area of a triangle is half the base times the height: ½ × 10 × 6 = 30 sq ft. At 6 in (0.5 ft) deep the volume is 30 × 0.5 = 15 cubic feet, or 15 ÷ 27 ≈ 0.5556 cubic yards.",
        ],
        code: "½ × 10 × 6 = 30 ft²\n30 × 0.5 = 15 ft³\n15 ÷ 27 = 0.5556 yd³",
      },
    ],
    method: {
      heading: "How cubic yards are calculated",
      paragraphs: [
        "A cubic yard is the volume of a cube that is 1 yard (3 feet) long on every side, so it holds 3 × 3 × 3 = 27 cubic feet. To find cubic yards, work out the volume in cubic feet and divide by 27.",
        "For a rectangular area the volume is length × width × depth. All three measurements must be in the same unit; when the depth is in inches, divide it by 12 first. A circular area uses π × radius² × depth, and a triangular area uses ½ × base × height × depth.",
        "One cubic yard equals exactly 0.764554857984 cubic meters, or about 764.55 liters, and holds about 201.97 US gallons. Coverage is easy to remember too: one cubic yard spread 1 inch deep covers 324 square feet, so at d inches deep it covers 324 ÷ d square feet.",
        "Suppliers usually sell bulk material in quarter-yard or half-yard steps, and ready-mix concrete by the yard, so the calculator rounds the order up to the next quarter yard.",
      ],
      formula: "Rectangle: yd³ = L × W × D ÷ 27\nCircle: yd³ = π × r² × D ÷ 27\nTriangle: yd³ = ½ × base × height × D ÷ 27\n(L, W, D in feet) · 1 yd³ = 27 ft³ = 0.7646 m³",
    },
    useCases: [
      "Ordering mulch, compost or topsoil for garden beds, borders and tree rings.",
      "Estimating ready-mix concrete for slabs, footings, paths and shed bases.",
      "Working out how many cubic yards of gravel, sand or crushed stone a driveway, patio base or trench needs.",
      "Planning fill dirt for leveling a yard or filling a hole, and comparing bulk prices per cubic yard.",
      "Deciding between buying bulk by the yard or bagged material from a store.",
    ],
    tips: [
      "Convert inches to feet before multiplying. Using a 4-inch depth as 4 instead of 0.3333 ft makes the result 12 times too big.",
      "Do not confuse cubic yards with square yards. Square yards measure a flat surface; cubic yards add depth.",
      "Measure depth in several places and use the average, because ground and old slabs are rarely perfectly level.",
      "Add 5–10% extra for waste, settling and spillage, and more for loose fill that will be compacted.",
      "Split irregular shapes into rectangles, circles and triangles, calculate each, and add the results.",
      "Use the Cubic Feet Calculator for the volume of boxes, rooms and tanks, and the Gravel Calculator for gravel priced by the ton.",
    ],
  },
  "asphalt-calculator": {
    howTo: [
      "Choose what you want to work out. Rectangle / driveway suits driveways, parking areas, paths and rectangular patches: enter the length, width and compacted thickness. Circle suits round turnarounds and pads: enter the diameter and thickness. Tons → area covered works the other way: enter how many tons you have or plan to buy and the thickness, and it shows how much area that asphalt will pave.",
      "Set the length / width unit (feet, inches, yards or meters) and the thickness unit (inches, centimeters or feet). Paving thickness is almost always quoted in inches, so inches is the default.",
      "Check the density. The calculator starts at 145 lb per cubic foot, a common figure for compacted hot-mix asphalt; presets are available for denser mixes, porous asphalt and cold patch, or type the density your supplier gives you.",
      "Optionally add an extra percentage for waste (5% by default) and a price per ton for a cost estimate.",
      "Read the tons of asphalt needed, rounded up to the next half ton for ordering, along with the area in square feet and square yards, the weight in pounds, the volume in cubic feet and cubic yards, and how many square feet one ton covers at your thickness. The working box lists every step.",
    ],
    examples: [
      {
        title: "A 50 × 12 ft driveway paved 3 inches thick",
        body: [
          "The area is 50 × 12 = 600 sq ft, which is 600 ÷ 9 ≈ 66.6667 square yards. The thickness is 3 in ÷ 12 = 0.25 ft, so the volume is 600 × 0.25 = 150 cubic feet, or 150 ÷ 27 ≈ 5.5556 cubic yards.",
          "At 145 lb per cubic foot the asphalt weighs 150 × 145 = 21,750 lb, and 21,750 ÷ 2,000 = 10.875 US tons.",
          "Adding 5% extra gives 10.875 × 1.05 ≈ 11.4188 tons, so you would order about 11.5 tons. At $120 per ton, 11.4188 tons costs about $1,370.25.",
        ],
        code: "50 × 12 = 600 ft²\n3 in ÷ 12 = 0.25 ft\n600 × 0.25 = 150 ft³\n150 × 145 = 21,750 lb\n21,750 ÷ 2,000 = 10.875 tons\n10.875 × 1.05 = 11.4188 tons → order 11.5 tons",
      },
      {
        title: "A 2-inch overlay on a 60 × 20 ft parking area",
        body: [
          "The area is 60 × 20 = 1,200 sq ft. At 2 in (0.1667 ft) thick the volume is 1,200 × 0.1667 = 200 cubic feet, about 7.4074 cubic yards.",
          "The weight is 200 × 145 = 29,000 lb, which is 29,000 ÷ 2,000 = 14.5 tons before any extra allowance.",
        ],
        code: "60 × 20 = 1,200 ft²\n1,200 × (2 ÷ 12) = 200 ft³\n200 × 145 = 29,000 lb\n29,000 ÷ 2,000 = 14.5 tons",
      },
      {
        title: "A round turnaround 20 ft across, 2 inches thick",
        body: [
          "The radius is 10 ft, so the area is π × 10² ≈ 314.1593 sq ft. At 2 in thick the volume is 314.1593 × 0.1667 ≈ 52.3599 cubic feet.",
          "That weighs 52.3599 × 145 ≈ 7,592.19 lb, or about 3.7961 tons.",
        ],
        code: "π × 10² = 314.1593 ft²\n314.1593 × 0.1667 = 52.3599 ft³\n52.3599 × 145 = 7,592.19 lb\n7,592.19 ÷ 2,000 = 3.7961 tons",
      },
      {
        title: "How much area 10 tons covers at 2 inches",
        body: [
          "Ten tons is 20,000 lb. At 145 lb per cubic foot that is 20,000 ÷ 145 ≈ 137.9310 cubic feet of asphalt.",
          "Spread 2 in (0.1667 ft) thick, it covers 137.9310 ÷ 0.1667 ≈ 827.59 sq ft, or about 91.95 square yards. One ton covers about 82.76 sq ft at 2 inches.",
        ],
        code: "10 × 2,000 = 20,000 lb\n20,000 ÷ 145 = 137.9310 ft³\n137.9310 ÷ 0.1667 = 827.59 ft²",
      },
    ],
    method: {
      heading: "How asphalt tonnage is calculated",
      paragraphs: [
        "Asphalt is sold by weight, usually in US tons, but the amount a job needs depends on volume: the area to be paved multiplied by the compacted thickness. So the calculation first finds the volume and then converts it to weight using the density of the mix.",
        "Convert the thickness to feet by dividing inches by 12. Multiply length × width × thickness, all in feet, to get cubic feet. Multiply by the density in pounds per cubic foot, then divide by 2,000 because one US short ton is 2,000 lb. A circular area uses π × radius² in place of length × width.",
        "At 145 lb per cubic foot, one cubic yard of compacted asphalt weighs 27 × 145 = 3,915 lb, about 1.9575 tons. Coverage follows from the same numbers: one ton is 2,000 ÷ 145 ≈ 13.7931 cubic feet, which at t inches thick covers 13.7931 ÷ (t ÷ 12) square feet, about 55.17 sq ft at 3 inches.",
        "Asphalt compact loose when it is laid, so always use the finished, compacted thickness. Loose mix is thicker before rolling, and ordering by the loose depth would overstate the tonnage.",
      ],
      formula: "Cubic feet = L × W × (thickness in ÷ 12)\nTons = cubic feet × density (lb/ft³) ÷ 2,000\nCircle: area = π × r²\nSq ft per ton = 2,000 ÷ (density × thickness in ÷ 12)",
    },
    useCases: [
      "Estimating asphalt for a new residential driveway or an extension.",
      "Planning an overlay or resurfacing layer on an existing driveway or parking lot.",
      "Working out tonnage for paths, basketball pads, turnarounds and small commercial lots.",
      "Checking a contractor's quote by comparing their tonnage with your own measurements.",
      "Seeing how far a delivered load of asphalt or cold patch will go at a chosen thickness.",
    ],
    tips: [
      "Use the compacted thickness. A 3-inch finished layer is what the tonnage is based on, not the loose depth before compaction.",
      "Convert inches to feet before multiplying. Treating a 3-inch thickness as 3 ft makes the result 12 times too big.",
      "Do not confuse square yards with cubic yards: paving quotes often use square yards of area, while tonnage depends on thickness too.",
      "Ask the supplier for the density of their mix. A change from 145 to 150 lb per cubic foot adds about 3.4% to the tonnage.",
      "Add 5–10% for uneven bases, edges, hand work around obstacles and spillage.",
      "Split irregular areas into rectangles and circles, calculate each, and add the tonnages.",
      "Use the Gravel Calculator for the compacted stone base under the asphalt, and the Cubic Yard Calculator for volume-based materials.",
    ],
  },
  "siding-calculator": {
    howTo: [
      "Choose how you want to start. Walls, gables & openings is the full method: enter the length and height of each wall, the gable ends, and the windows and doors to subtract. Known wall area is for when you already have the net wall area in square feet, for example from a contractor's takeoff.",
      "Pick the length / height unit: feet, inches or meters. Feet is the default, and the calculator converts everything to square feet for you.",
      "Enter each wall. Each row has a length, a height and a How many box, so two identical walls, such as the front and back of a rectangular house, can go on one row. Leave unused rows blank, and use + Add wall if you have more than four different wall sizes.",
      "Enter the gable ends, the triangular parts of the wall under a pitched roof: the number of gables, their width (the width of the wall below) and their height (from the top of the wall to the peak). Leave the number at 0 if the house has no gables on the sides being sided.",
      "Enter the openings to subtract: the number of windows with their average width and height, and the number of doors (including garage doors) with their average width and height. If openings are very different sizes, work out their total area and enter it as one opening with height 1.",
      "Set the waste allowance (10% by default), the coverage per carton (200 sq ft by default, with a 100 sq ft preset) and, if you want a budget, a price per square.",
      "Read the squares of siding needed, the area in square feet, the number of cartons to buy and, if you entered a price, the estimated material cost. The working box lists every step.",
    ],
    examples: [
      {
        title: "A single-story 40 × 30 ft house with 9 ft walls",
        body: [
          "The two long walls are 40 × 9 = 360 sq ft each, or 720 sq ft together. The two short walls are 30 × 9 = 270 sq ft each, or 540 sq ft together. The walls total 720 + 540 = 1,260 sq ft.",
          "The two gable ends are on the 30 ft walls. Each is a triangle 30 ft wide and 6 ft high, so each is 30 × 6 ÷ 2 = 90 sq ft, and the two gables add 180 sq ft. The gross area is 1,260 + 180 = 1,440 sq ft.",
          "There are 8 windows of 3 × 4 ft, which is 8 × 12 = 96 sq ft, and 2 doors of 3 × 7 ft, which is 2 × 21 = 42 sq ft. The openings total 96 + 42 = 138 sq ft.",
          "The net siding area is 1,440 − 138 = 1,302 sq ft, or 13.02 squares before waste. Adding 10% waste gives 1,302 × 1.10 = 1,432.2 sq ft, which is 1,432.2 ÷ 100 = 14.322 squares, so you would order 15 squares.",
          "With cartons that cover 200 sq ft, 1,432.2 ÷ 200 = 7.161, so you need 8 cartons. At $350 per square, 14.322 squares cost about $5,012.70, or $5,250 for 15 whole squares.",
        ],
        code: "2 × (40 × 9) = 720 ft²\n2 × (30 × 9) = 540 ft²\n2 × (30 × 6 ÷ 2) = 180 ft²\nGross: 720 + 540 + 180 = 1,440 ft²\nOpenings: 8 × 3 × 4 + 2 × 3 × 7 = 96 + 42 = 138 ft²\nNet: 1,440 − 138 = 1,302 ft²\nWith 10% waste: 1,302 × 1.10 = 1,432.2 ft²\nSquares: 1,432.2 ÷ 100 = 14.322 → order 15\nCartons: 1,432.2 ÷ 200 = 7.161 → 8 cartons",
      },
      {
        title: "A 12 × 10 ft shed with a gable roof",
        body: [
          "The two 12 ft walls are 12 × 8 = 96 sq ft each, or 192 sq ft. The two 10 ft walls are 10 × 8 = 80 sq ft each, or 160 sq ft. The walls total 352 sq ft.",
          "The two gables sit on the 10 ft ends and rise 3 ft. Each is 10 × 3 ÷ 2 = 15 sq ft, so the gables add 30 sq ft and the gross area is 382 sq ft.",
          "The door is 3 × 6.5 ft = 19.5 sq ft and the window is 2 × 3 ft = 6 sq ft, so 25.5 sq ft of openings come off. The net area is 382 − 25.5 = 356.5 sq ft.",
          "With 10% waste the shed needs 356.5 × 1.10 = 392.15 sq ft, or 3.9215 squares. At 200 sq ft per carton, 392.15 ÷ 200 = 1.9608, so 2 cartons are enough.",
        ],
        code: "2 × (12 × 8) + 2 × (10 × 8) = 192 + 160 = 352 ft²\n2 × (10 × 3 ÷ 2) = 30 ft²\nGross: 382 ft²\nOpenings: 19.5 + 6 = 25.5 ft²\nNet: 356.5 ft²\nWith 10% waste: 392.15 ft² = 3.9215 squares\nCartons: 392.15 ÷ 200 = 1.9608 → 2 cartons",
      },
      {
        title: "Starting from a known wall area of 1,500 sq ft",
        body: [
          "If a quote or a drawing already gives the net wall area, switch to Known wall area and enter 1,500. That is 15 squares before waste.",
          "Adding 10% waste gives 1,500 × 1.10 = 1,650 sq ft, or 16.5 squares. At 200 sq ft per carton, 1,650 ÷ 200 = 8.25, so you would buy 9 cartons. At 100 sq ft per carton it would be 17 cartons.",
        ],
        code: "1,500 × 1.10 = 1,650 ft²\n1,650 ÷ 100 = 16.5 squares\n1,650 ÷ 200 = 8.25 → 9 cartons",
      },
    ],
    method: {
      heading: "How siding quantities are calculated",
      paragraphs: [
        "Siding is estimated by area. Measure each wall as a rectangle, length × height, and add the walls together. A wall with a different height, such as a two-story end or a raised section, is entered as its own row.",
        "Gable ends are triangles sitting on top of the rectangular wall, so each gable adds width × height ÷ 2. The gable height is measured from the top of the wall to the ridge, not the height of the whole wall.",
        "Windows, doors and garage doors are not sided, so their area is subtracted to get the net siding area. The waste allowance is then added as a percentage, and the result is divided by 100 because one square of siding covers 100 sq ft.",
        "Cartons are found by dividing the area with waste by the coverage printed for the product and rounding up to a whole carton. Because you cannot buy part of a carton, the carton count is always rounded up.",
      ],
      formula: "Wall area = Σ (length × height × count)\nGable area = number × (width × height ÷ 2)\nNet area = wall area + gable area − windows − doors\nArea with waste = net area × (1 + waste % ÷ 100)\nSquares = area with waste ÷ 100\nCartons = area with waste ÷ coverage per carton (rounded up)",
    },
    useCases: [
      "Estimating vinyl, fiber cement, engineered wood or cedar siding for a whole house.",
      "Working out siding for a garage, shed, workshop or home addition.",
      "Checking a contractor's material list or quote against your own measurements.",
      "Comparing the material cost of siding options using a price per square.",
      "Turning a wall area from plans into squares and cartons before ordering.",
    ],
    tips: [
      "Measure the walls, not the floor. A house's floor area says nothing reliable about its outside wall area, which depends on wall height, stories and gables.",
      "Measure gable height from the top of the wall to the peak. Using the height from the ground makes the gable far too large.",
      "Include every outside wall that will be sided, and remember that opposite walls are often the same size, so the How many box saves typing.",
      "Decide how to treat small openings. Subtracting every small window and using a low waste allowance can leave you short, because offcuts around openings are often unusable.",
      "Add more waste for houses with many corners, dormers, bay windows or diagonal siding; 15% is safer in those cases.",
      "Check the coverage per carton on the product label. Cartons of 1 square and 2 squares are both common, and using the wrong figure doubles or halves the carton count.",
      "Do not forget trim. Corners, starter strips, J-channel around windows and doors and soffit are ordered separately from the siding itself.",
      "Use the Square Footage Calculator to add up irregular wall sections, and the Roofing Calculator for the roof above the walls.",
    ],
  },
  "time-card-calculator": {
    howTo: [
      "For each day you worked, enter the start time and the end time. The rows are labelled Monday to Sunday, and you can rename any row, for example to a date. Leave days off blank.",
      "Enter the unpaid break for that day in minutes, such as 30 for a half-hour lunch. Leave it blank if there was no unpaid break.",
      "If you worked past midnight, just enter the end time as it appears on the clock. When the end time is earlier than the start time, the calculator treats the shift as overnight and adds 24 hours.",
      "Choose whether to round each day: exact minutes, or the nearest 5, 6 (one-tenth of an hour) or 15 minutes (a quarter hour), to match how your employer rounds.",
      "Set the overtime threshold in hours for the period (40 by default, the common US weekly rule). Clear it if you do not want overtime separated. Use + Add day for pay periods longer than a week.",
      "Optionally enter an hourly rate and an overtime multiplier (1.5 by default, meaning time and a half) to see gross pay.",
      "Read the total hours in hours and minutes and in decimal hours, the regular and overtime hours, and the pay breakdown. The working box lists each day's hours.",
    ],
    examples: [
      {
        title: "A standard Monday to Friday week, 8:00 AM to 5:00 PM",
        body: [
          "Each day runs from 8:00 AM to 5:00 PM, which is 9 hours, or 540 minutes. Subtracting a 30-minute unpaid lunch leaves 510 minutes, which is 8 hours 30 minutes, or 8.5 decimal hours.",
          "Five identical days give 5 × 510 = 2,550 minutes. That is 2,550 ÷ 60 = 42.5 hours, or 42 hours 30 minutes.",
          "With overtime after 40 hours, the week has 40 regular hours and 42.5 − 40 = 2.5 overtime hours. This is the example the calculator shows when it first loads.",
        ],
        code: "Each day: 17:00 − 08:00 = 9 h = 540 min\nMinus break: 540 − 30 = 510 min = 8 h 30 min = 8.5 h\nWeek: 5 × 510 = 2,550 min = 42.5 h\nOvertime: 42.5 − 40 = 2.5 h",
      },
      {
        title: "A varied week with a Saturday shift and pay at $18.50",
        body: [
          "Monday: 8:00 AM to 5:30 PM is 9 hours 30 minutes, minus a 45-minute break = 8 hours 45 minutes = 8.75 hours.",
          "Tuesday: 7:45 AM to 4:15 PM is 8 hours 30 minutes, minus 30 minutes = 8 hours = 8 hours.",
          "Wednesday: 9:00 AM to 5:00 PM is 8 hours, minus 60 minutes = 7 hours.",
          "Thursday: 8:00 AM to 6:00 PM is 10 hours, minus 30 minutes = 9 hours 30 minutes = 9.5 hours.",
          "Friday: 8:00 AM to 3:00 PM with no break = 7 hours.",
          "Saturday: 10:00 AM to 2:30 PM with no break = 4 hours 30 minutes = 4.5 hours.",
          "The week totals 8.75 + 8 + 7 + 9.5 + 7 + 4.5 = 44.75 hours, which is 44 hours 45 minutes. Overtime is 44.75 − 40 = 4.75 hours, and regular hours are 40.",
          "At $18.50 an hour, regular pay is 40 × 18.50 = $740.00. Overtime pay at time and a half is 4.75 × 18.50 × 1.5 = 4.75 × 27.75 = $131.81. Gross pay is 740.00 + 131.81 = $871.81, before taxes and deductions.",
        ],
        code: "Mon 8.75 + Tue 8 + Wed 7 + Thu 9.5 + Fri 7 + Sat 4.5 = 44.75 h\nRegular 40 h × $18.50 = $740.00\nOvertime 4.75 h × $18.50 × 1.5 = $131.81\nGross pay = $871.81",
      },
      {
        title: "An overnight shift and rounding to the quarter hour",
        body: [
          "A night shift starts at 10:00 PM and ends at 6:30 AM. From 10:00 PM to midnight is 2 hours, and midnight to 6:30 AM is 6 hours 30 minutes, so the shift is 8 hours 30 minutes. Subtracting a 30-minute unpaid break leaves 8 hours.",
          "For rounding, suppose a day runs from 8:07 AM to 5:00 PM with a 30-minute break. That is 8 hours 53 minutes minus 30 minutes = 8 hours 23 minutes = 503 minutes.",
          "Rounded to the nearest 15 minutes, 503 ÷ 15 = 33.53, which rounds to 34, and 34 × 15 = 510 minutes = 8 hours 30 minutes. Rounded to the nearest 6 minutes, 503 ÷ 6 = 83.83, which rounds to 84, and 84 × 6 = 504 minutes = 8 hours 24 minutes.",
        ],
        code: "Overnight: (24:00 − 22:00) + 06:30 = 2 h + 6 h 30 min = 8 h 30 min\nMinus break: 8 h 30 min − 30 min = 8 h\nRounding: 17:00 − 08:07 − 30 min = 503 min\nNearest 15: 510 min = 8 h 30 min\nNearest 6: 504 min = 8 h 24 min",
      },
    ],
    method: {
      heading: "How time card hours are calculated",
      paragraphs: [
        "Each day is worked out in minutes. The start and end times are converted to minutes after midnight, and the end time minus the start time gives the length of the shift. If the end time is earlier than the start time, 24 hours (1,440 minutes) are added so that overnight shifts come out positive.",
        "The unpaid break is subtracted to get the time worked that day. If rounding is on, the day's worked minutes are rounded to the nearest chosen step, and the rounded days are added to get the total for the period.",
        "Minutes are shown as hours and minutes, and also as decimal hours by dividing by 60, because payroll systems usually multiply decimal hours by the hourly rate. If an overtime threshold is set, hours up to the threshold are regular hours and anything above it is overtime.",
        "Gross pay is regular hours times the hourly rate, plus overtime hours times the hourly rate times the overtime multiplier. It does not include taxes, deductions, shift differentials or holiday premiums.",
      ],
      formula: "Shift minutes = end − start (+ 1,440 if end < start)\nWorked minutes = shift minutes − unpaid break\nDecimal hours = worked minutes ÷ 60\nOvertime hours = max(0, total hours − threshold)\nGross pay = regular hours × rate + overtime hours × rate × multiplier",
    },
    useCases: [
      "Adding up a weekly paper or spreadsheet time card before submitting it.",
      "Checking a payslip's hours and overtime against your own record of start, end and break times.",
      "Estimating gross pay for hourly work, including time-and-a-half overtime.",
      "Totalling hours for night shifts that cross midnight.",
      "Freelancers and contractors totalling billable hours for a week or a two-week period.",
      "Converting hours and minutes on a time card into decimal hours for payroll.",
    ],
    tips: [
      "Do not add minutes as if they were decimals. 8 hours 30 minutes is 8.5 hours, not 8.3, and 7 hours 45 minutes is 7.75 hours.",
      "Subtract only unpaid breaks. Paid rest breaks are usually counted as hours worked, so do not enter them as break minutes.",
      "Use the same clock format throughout. 5:00 PM is 17:00; mixing up AM and PM changes a shift by 12 hours.",
      "For overnight shifts, enter the actual clock times and let the calculator add the day. Do not add 12 or 24 by hand as well.",
      "Match your employer's rounding rule. Some round each punch, some round each day, and some do not round at all; this calculator rounds each day's worked time.",
      "Overtime rules vary. In the US, federal overtime is generally after 40 hours in a workweek, but some states also have daily overtime, and other countries differ. Adjust the threshold and multiplier to your rules.",
      "Gross pay is before tax. Take-home pay will be lower after income tax, social security and other deductions.",
    ],
  },
  "amortization-calculator": {
    "howTo": [
      "Enter the loan amount. Use the amount actually borrowed, not the full purchase price: if you are buying a $30,000 vehicle with a $5,000 down payment, enter $25,000. Include any fees that the lender adds to the loan balance.",
      "Enter the fixed annual interest rate as a percentage, such as 6 for 6%. Use 0 for an interest-free installment plan.",
      "Enter the loan term in years and additional months. A five-year loan is 5 years and 0 months; an 18-month loan is 1 year and 6 months. Terms from 1 month to 50 years are supported.",
      "Optionally enter an extra amount that you plan to pay every month on top of the regular payment. Leave it at zero to see the standard schedule.",
      "Optionally choose the month of your first payment to add calendar months to the table and the downloaded file.",
      "Read the regular monthly payment, total paid, total interest and payoff time. The annual table groups each 12 payments into a loan year. Switch to Monthly to see individual payments, or select Download CSV to save every payment, including separate scheduled and extra amounts."
    ],
    "examples": [
      {
        "title": "A $10,000 loan at 6% for 3 years",
        "body": [
          "The monthly interest rate is 6% ÷ 12 = 0.5%, or 0.005. The number of payments is 3 × 12 = 36. Raising 1.005 to the power of 36 gives approximately 1.196681.",
          "The monthly payment is 10,000 × 0.005 ÷ (1 − (1.005)^−36), which is approximately $304.2194. This calculator rounds the regular payment to $304.22.",
          "In month 1, interest is $10,000 × 0.005 = $50.00. The remaining $304.22 − $50.00 = $254.22 repays principal, leaving $10,000 − $254.22 = $9,745.78.",
          "In month 2, interest is $9,745.78 × 0.005 = $48.7289, rounded to $48.73. Principal repaid is $304.22 − $48.73 = $255.49, leaving $9,745.78 − $255.49 = $9,490.29.",
          "After 12 payments, you have paid $514.70 in interest and $3,135.94 in principal, and the balance is $6,864.06. The 36th and final payment is adjusted to $304.18 to clear the loan exactly.",
          "Over the full term, 35 payments of $304.22 plus one of $304.18 equal $10,647.70 + $304.18 = $10,951.88. Total interest is $10,951.88 − $10,000 = $951.88. These are the loan details the calculator shows when it first loads."
        ]
      },
      {
        "title": "Adding $100 to each monthly payment",
        "body": [
          "Keep the same $10,000 loan, 6% rate and 3-year term, and enter $100 as the extra monthly payment. The first payment becomes $304.22 + $100 = $404.22. Interest is still $50.00, so principal falls by $304.22 − $50.00 + $100 = $354.22, leaving $9,645.78.",
          "The debt is cleared in 27 months, which is 36 − 27 = 9 months early. The last payment is only $191.91, covering the remaining $190.96 of principal plus $0.95 of interest.",
          "Total paid is $10,701.63, including $701.63 of interest. The interest saving is $951.88 − $701.63 = $250.25."
        ],
        "code": "Without extra payments: 36 months, $951.88 interest\nWith $100 extra monthly: 27 months, $701.63 interest\nInterest saved: $951.88 − $701.63 = $250.25"
      },
      {
        "title": "Choosing between a 3-year and a 5-year term",
        "body": [
          "For the same $10,000 at 6%, extending the term to 5 years (60 months) lowers the monthly payment to $193.33, which is $304.22 − $193.33 = $110.89 less each month.",
          "The 60-month loan costs $1,599.68 in total interest, and the total repaid is $10,000 + $1,599.68 = $11,599.68. Compared with 3 years, the longer term adds $1,599.68 − $951.88 = $647.80 of interest."
        ]
      },
      {
        "title": "A $250,000 mortgage at 6% over 30 years",
        "body": [
          "Over 360 monthly payments, the regular payment is $1,498.88. First-month interest is $250,000 × 0.06 ÷ 12 = $1,250.00, so only $1,498.88 − $1,250.00 = $248.88 goes to principal. About 83.4% of that first payment is interest.",
          "If every payment follows the standard schedule, total interest is $289,593.37. Adding $200 a month pays off the mortgage in 267 months (22 years and 3 months), 93 months early. Interest then totals $203,361.39, a saving of $289,593.37 − $203,361.39 = $86,231.98.",
          "Alternatively, choosing a 15-year term from the start gives a monthly payment of $2,109.64 and total interest of $129,735.85 at the same 6% rate."
        ]
      }
    ],
    "method": {
      "heading": "Amortization formula and monthly calculation",
      "paragraphs": [
        "The calculator assumes a fixed interest rate, equal monthly intervals, and the first payment one month after the money is borrowed. It divides the annual rate by 12 to get the monthly rate. This is a nominal interest rate, not necessarily the loan's annual percentage rate (APR), which may include certain fees.",
        "In the formula, M is the regular monthly payment, P is the amount borrowed, r is the monthly interest rate as a decimal, and n is the total number of months. If the interest rate is zero, the payment is simply P ÷ n.",
        "For each month, interest equals the opening balance multiplied by r and rounded to the nearest cent. The regular payment minus that interest, plus any extra payment, is deducted from the balance. The new balance becomes the starting point for the next month.",
        "The final payment is limited to the remaining balance plus that month's interest. On the last month of the original term, the calculator adjusts the payment to settle any balance left by rounding. Annual rows summarize groups of 12 payments starting with the first payment, rather than calendar years.",
        "These results are estimates for planning. Lenders may calculate interest daily, collect payments on different dates or round differently, so use the lender's disclosure and statements for the amounts you actually owe."
      ],
      "formula": "r = annual interest rate ÷ 100 ÷ 12\nn = years × 12 + additional months\nM = P × r ÷ [1 − (1 + r)^−n]\nMonthly interest = opening balance × r\nPrincipal repaid = payment + extra payment − monthly interest\nClosing balance = opening balance − principal repaid"
    },
    "useCases": [
      "Comparing mortgage offers by looking at both the monthly payment and the interest paid over the whole term.",
      "Estimating the balance left on a car loan when deciding whether to sell, trade in or refinance the vehicle.",
      "Budgeting repayments for a personal loan, equipment purchase or small-business loan.",
      "Deciding how much extra to pay each month by weighing the interest saved against keeping cash available for other needs.",
      "Recording loan repayments in a spreadsheet, separating interest expense from reductions in the principal."
    ],
    "tips": [
      "Enter 6 for a 6% interest rate, not 0.06, and enter the annual rate rather than the monthly rate. The calculator performs the monthly conversion.",
      "Do not judge two loans only by their monthly payments. A longer term usually lowers the payment while increasing total interest, as the 3-year and 5-year example shows.",
      "Compare the interest rate with the APR and check upfront fees separately. A loan with a lower stated rate can still cost more if its fees are high.",
      "Before making extra payments, check whether the lender charges a prepayment penalty. Ask the lender to apply additional money to principal; otherwise it may be treated as an advance payment under the terms of your loan.",
      "Budget for property taxes, homeowners insurance, mortgage insurance and other recurring charges on top of the payment shown here.",
      "If you enter an existing loan, use its current principal balance and remaining number of payments. Entering the original amount together with the remaining term will overstate the payment.",
      "Keep an emergency reserve in mind before committing to large extra payments. Money used to repay a loan is generally harder to access again than money held in savings."
    ]
  },
  "deck-calculator": {
    "howTo": [
      "Enter the deck length measured in the direction the deck boards will run, then the deck width measured across the rows. For a deck attached to a house, length is the side parallel to the house if the boards run parallel to the house. Swap the two measurements to compare the other layout.",
      "Enter the actual width of one deck board and the gap recommended by the manufacturer. Do not use the nominal lumber size: a nominal 5/4 × 6 or 2 × 6 board is typically 5.5 inches wide.",
      "Choose the length of the boards you intend to buy. A board at least as long as the deck avoids end-to-end joints. Set a waste allowance; 10% is a common starting point for a simple straight layout.",
      "Leave the offcut option unchecked to count separate boards for every row. Check it only if you plan to combine usable offcuts across rows, and verify that estimate with a cutting plan.",
      "Enter the maximum joist spacing allowed for your decking, the number of screws at each crossing and the number of screws in a box. Select how many sides need railing and enter the longest railing section your supplier sells.",
      "Replace the illustrative prices with your supplier's prices and enter your sales tax. If you are only replacing the deck boards, leave the unused prices blank so they do not add to the total."
    ],
    "examples": [
      {
        "title": "A 16 × 12 ft deck attached to a house",
        "body": [
          "The deck area is 16 × 12 = 192 sq ft. The width across the rows is 12 × 12 = 144 inches. With 5.5-inch boards and 0.25-inch gaps, each row plus one gap takes 5.75 inches. The row calculation is (144 + 0.25) ÷ 5.75 = 144.25 ÷ 5.75 ≈ 25.087, which rounds up to 26 rows.",
          "The first 25 rows use 25 × 5.5 = 137.5 inches of board. Including the 25 gaps needed to reach a 26th row gives 137.5 + 25 × 0.25 = 137.5 + 6.25 = 143.75 inches. The last row therefore covers only 144 − 143.75 = 0.25 inches. This is a very narrow strip, so a practical builder would adjust the width or split the trimming across several boards rather than install that strip.",
          "Each row is 16 ft long and each purchased board is 16 ft, so 26 boards are needed before waste. Adding 10% gives 26 × 1.10 = 28.6, rounded up to 29 deck boards.",
          "The joists are spread along the 16 ft length, or 192 inches. At a maximum of 16 inches on center, there are 192 ÷ 16 = 12 intervals, plus one joist at the starting edge: 12 + 1 = 13 joists. Each joist is 12 ft long.",
          "With two screws at every crossing, the basic count is 26 × 13 × 2 = 676 screws. Adding 10% gives 676 × 1.10 = 743.6, rounded up to 744 screws. Boxes of 350 give 744 ÷ 350 ≈ 2.126, so buy 3 boxes.",
          "Railing the three open sides means covering 12 + 16 + 12 = 40 ft. With 8 ft sections, each 12 ft side needs 2 sections and the 16 ft side needs 2, for 2 + 2 + 2 = 6 sections. The continuous three-sided run needs 6 + 1 = 7 railing posts.",
          "Using the illustrative prices, deck boards cost 29 × $40 = $1,160, joists cost 13 × $25 = $325, screws cost 3 × $35 = $105 and railing costs 6 × $150 = $900. The subtotal is $1,160 + $325 + $105 + $900 = $2,490. Sales tax at 5% is $2,490 × 0.05 = $124.50, making the total $2,614.50."
        ]
      },
      {
        "title": "Joining shorter boards on a 20 × 10 ft freestanding deck",
        "body": [
          "Now plan a 20 ft × 10 ft deck, which covers 20 × 10 = 200 sq ft. Keep the 5.5-inch boards and 0.25-inch gaps, but buy 12 ft boards. The width is 10 × 12 = 120 inches. Rows = (120 + 0.25) ÷ 5.75 ≈ 20.913, rounded up to 21 rows. The first 20 rows and the 20 gaps before the next row cover 20 × 5.75 = 115 inches, leaving 120 − 115 = 5 inches for the final row.",
          "Each 20 ft row needs two pieces because 12 ft is shorter than 20 ft. Buying separate boards for every row gives 21 × 2 = 42 boards. With 10% waste, 42 × 1.10 = 46.2, rounded up to 47 boards.",
          "If offcuts can be reused, the minimum linear requirement is 21 × 20 = 420 ft. Dividing by 12 ft gives 420 ÷ 12 = 35 boards. Adding waste gives 35 × 1.10 = 38.5, rounded up to 39 boards, a saving of 47 − 39 = 8 boards if the cutting plan works.",
          "At 16-inch joist spacing, 20 × 12 = 240 inches, and 240 ÷ 16 = 15 intervals, so there are 15 + 1 = 16 joists, each 10 ft long. There are 21 butt joints, one in each row, when each row uses two pieces. Screws before waste are (21 × 16 + 21) × 2 = (336 + 21) × 2 = 714. With 10% waste this becomes 714 × 1.10 = 785.4, rounded up to 786 screws, or 3 boxes of 350.",
          "A railing around all four sides covers 10 + 20 + 10 + 20 = 60 ft. The two 10 ft sides need 2 sections each and the two 20 ft sides need 3 each: 2 + 3 + 2 + 3 = 10 sections. In a closed loop, 10 sections meet at 10 shared posts."
        ]
      }
    ],
    "method": {
      "heading": "Deck material formulas",
      "formula": "Rows = round up ((deck width in inches + gap) ÷ (board width + gap))\nPieces per row = round up (deck length ÷ purchased board length)\nBoards = round up (base boards × (1 + waste % ÷ 100))\nJoists = round up (deck length in inches ÷ joist spacing) + 1\nScrews = (rows × joists + butt joints) × screws per crossing",
      "paragraphs": [
        "A row of boards has one fewer gap than the number of boards. Adding one gap to the deck width before dividing accounts for this: if N boards cover the width exactly, then width = N × board width + (N − 1) × gap. Every purchase quantity that must be a whole item is rounded upward.",
        "By default, base boards equal rows multiplied by pieces per row. With the offcut option, base boards equal the rows multiplied by deck length, divided by purchased board length, rounded up. The screw count adds one extra set of fasteners for each butt joint, assuming both ends of the joint are fastened at a support. The waste allowance applies to screws as well.",
        "Joists are placed at both edges of the deck and distributed evenly so that the spacing never exceeds the maximum entered. Railing sections are counted separately along each side. Three adjoining sides share their two inside corners, while four sides form a closed loop in which every section ends at a shared post.",
        "The cost is the sum of purchased quantities multiplied by their unit prices, plus sales tax on that subtotal. The railing price is treated as the price of a complete section, including its share of posts."
      ]
    },
    "useCases": [
      "Replacing worn wood decking on an existing frame while keeping the joists, by entering only the deck board and fastener prices.",
      "Comparing two board lengths before ordering, especially when one length spans the whole deck and another requires joints.",
      "Estimating a new backyard deck for a patio, outdoor dining area or hot tub surroundings.",
      "Preparing a material budget for a homeowner build and comparing it with the materials portion of a contractor's quote.",
      "Estimating an L-shaped or multi-level deck by calculating each rectangular section separately and adding the results."
    ],
    "tips": [
      "Measure the finished deck, including any planned overhang. Small differences in width can add an entire row when the layout is close to the edge of a board.",
      "Diagonal decking, picture-frame borders and herringbone patterns are not modeled here. They create more cuts and often require closer joist spacing; increase the waste allowance and make a separate cutting plan.",
      "Check the decking manufacturer's instructions for gaps. Composite boards expand and contract with temperature, and wet pressure-treated lumber can shrink as it dries.",
      "Every deck board end needs proper support. Where two boards meet end to end, you may need doubled joists or blocking, which this calculator does not add.",
      "Enter joist prices for boards long enough to span the full deck width. Railing systems also have specific post spacing: some advertised 8 ft kits require posts closer together, so use the manufacturer's installation spacing.",
      "Add beams, footings, rim boards, hangers, stairs, fascia, delivery and labor separately. Confirm permits, structural spans and guardrail requirements with your local building authority before construction."
    ]
  },
  "fence-calculator": {
    "howTo": [
      "Choose a three-sided backyard fence, a fully enclosed rectangle, or custom runs. For a custom fence, enter the lengths in feet and say whether the runs connect end to end, form a closed loop, or are separate. Measure along the intended fence line, using the centers of the corner positions.",
      "Add each gate, select the run where it goes, and enter the center-to-center distance between the two gate posts. Remove all gates if the fence has none.",
      "Set the maximum distance between posts to match your lumber or the fence manufacturer's installation instructions. For prefabricated panels, check whether the stated panel size refers to the width of the panel itself or the required distance between post centers.",
      "Choose between building with pickets and rails or installing prefabricated panels. For pickets, enter the actual board width and the gap you want. Then set the post-hole dimensions and concrete bag yield, or turn off concrete if you will use surface-mounted posts or another fixing method.",
      "Replace the illustrative prices with local quotes. The material list and cost breakdown update as you type."
    ],
    "examples": [
      {
        "title": "Three-sided wood picket fence with one gate",
        "body": [
          "A backyard fence starts at a house, runs 32 ft down the first side, 52 ft across the back, and 32 ft along the second side. A 4 ft gate is at one end of the back side. Posts may be at most 8 ft apart, center to center. These are the calculator's default measurements.",
          "The total boundary is 32 + 52 + 32 = 116 ft. Deducting the gate leaves 116 − 4 = 112 ft of fencing. The back side has 52 − 4 = 48 ft of fencing:"
        ],
        "code": "First side:   32 ft / 8 ft = 4 sections\nBack side:    48 ft / 8 ft = 6 sections\nSecond side:  32 ft / 8 ft = 4 sections\nTotal sections = 4 + 6 + 4 = 14\nPosts = 14 fence sections + 1 gate + 1 = 16 posts"
      },
      {
        "title": "Pickets, rails, concrete and cost for the same fence",
        "body": [
          "Each section is 8 × 12 = 96 inches long. With 5.5-inch pickets and 0.25-inch gaps, one section needs (96 + 0.25) / (5.5 + 0.25) = 96.25 / 5.75 ≈ 16.74, rounded up to 17 pickets. For comparison, 16 pickets and the 15 gaps between them cover only 16 × 5.5 + 15 × 0.25 = 91.75 inches.",
          "The fence needs 14 × 17 = 238 pickets before waste. Adding 10% gives 238 × 1.10 = 261.8, so buy 262 pickets. With three rails per section, it needs 14 × 3 = 42 rails. Adding 10% gives 42 × 1.10 = 46.2, so buy 47 rails, each 8 ft long.",
          "Each post hole is 10 inches in diameter and holds 30 inches of concrete. The posts are 3.5 inches square. The concrete area in one hole is π × (10 / 2)² − 3.5² ≈ 78.54 − 12.25 = 66.29 sq in. Multiplying by the depth and converting to cubic feet gives 66.29 × 30 / 1,728 ≈ 1.151 cu ft per post. Sixteen posts need about 18.41 cu ft. At 0.60 cu ft per bag, 18.41 / 0.60 ≈ 30.69, so buy 31 bags."
        ]
      },
      {
        "title": "Material cost of the picket fence",
        "body": [
          "Using the illustrative prices and 5% sales tax, the material cost is:"
        ],
        "code": "Posts:      16 × $18.00  =   $288.00\nPickets:   262 × $3.50   =   $917.00\nRails:      47 × $12.00  =   $564.00\nGate:        1 × $120.00 =   $120.00\nConcrete:   31 × $7.00   =   $217.00\nSubtotal                 = $2,106.00\nSales tax: 5% × $2,106   =   $105.30\nTotal                    = $2,211.30"
      },
      {
        "title": "Closed rectangular fence with prefabricated panels",
        "body": [
          "A fully enclosed yard measures 40 ft by 32 ft, for a perimeter of 2 × (40 + 32) = 144 ft. Place a 4 ft gate at one corner along a 40 ft side, and use panels with a maximum post spacing of 8 ft.",
          "The side with the gate has 36 ft of fencing, and 36 / 8 = 4.5, rounded up to 5 sections. Spacing those sections evenly makes each one 36 / 5 = 7.2 ft. The opposite 40 ft side needs 40 / 8 = 5 sections. Each 32 ft side needs 32 / 8 = 4 sections. Together that is 5 + 5 + 4 + 4 = 18 panels.",
          "With no waste allowance, order 18 panels. Because the fence is a closed loop, the last section returns to the first post, so the post count is 18 sections + 1 gate = 19 posts. If you allow 5% waste, the panel order becomes 18 × 1.05 = 18.9, rounded up to 19 panels."
        ]
      }
    ],
    "method": {
      "heading": "Formula and method",
      "formula": "Fencing on a run = run length − gate widths on that run\nSections on a run = round up (fencing length / maximum post spacing)\nOpen connected fence posts = sections + gates + 1\nClosed fence posts = sections + gates\nSeparate fences posts = sections + gates + number of separate runs\nPickets per section = round up ((section length in inches + gap) / (picket width + gap))\nConcrete per post (cu ft) = [π × (hole diameter / 2)² − post width²] × depth / 1,728",
      "paragraphs": [
        "Each run is calculated and rounded separately because posts are needed at corners. Dividing the total boundary by the post spacing can underestimate the number of sections. Within each run, the remaining fencing is divided into equal sections so that no section exceeds your maximum spacing.",
        "Every fence section and every gate runs between two posts. An open chain therefore has one more post than the number of sections and gates combined. A closed loop reuses its starting post. This method counts corner posts once on connected fences and includes the posts on both sides of each gate.",
        "The calculator assumes that all gates on a run sit together at one end of that run, leaving the rest of the run as one continuous stretch. If a gate is in the middle of a straight run, the fencing on each side must be divided separately. In that case, enter the fencing lengths on either side and the gate as their own connected custom runs.",
        "Pickets are estimated across the full center-to-center section length, which gives a slightly generous count because it does not deduct the width of the posts. Each prefabricated panel covers one section, including any shorter end section. The waste allowance applies to pickets, panels and rails before rounding up to whole items. One rail is purchased for every rail position in every section.",
        "Concrete volume is the volume of a cylindrical hole minus the volume of the square post buried in it. The depth field uses inches, as do the hole diameter and post width. Total concrete is divided by the bag yield and rounded up. Finally, each quantity is multiplied by its price, and sales tax is applied to the subtotal."
      ]
    },
    "useCases": [
      "Planning a wood privacy fence around a backyard where the house closes one side.",
      "Comparing the cost of building a fence from individual pickets and rails with buying ready-made panels.",
      "Estimating a fully enclosed vinyl or metal panel fence for a garden, dog run or storage area.",
      "Seeing how adding a walk gate or a wider driveway gate changes the number of posts and fence sections.",
      "Checking a contractor's material quantities before ordering supplies or requesting quotes."
    ],
    "tips": [
      "Confirm property boundaries with a survey or marked boundary pins, and contact your local utility-locating service before digging. In the United States, call 811 a few working days before excavation. Check local permits, height limits and homeowners association rules as well.",
      "Do not confuse the clear opening of a gate with the center-to-center distance between its posts. Gate manufacturers specify the rough opening and post spacing required for their hinges and latches, so use those dimensions.",
      "Prefabricated panels often require a specific post spacing. If you cannot trim a panel, adjust the layout or buy a narrower panel. Some vinyl and metal systems also use dedicated corner, end and gate posts; the calculator gives a total, so sort out those types before ordering.",
      "Measure the length along the ground on sloping areas. A fence that follows a slope is longer than its horizontal map measurement, and stepped or racked panels may use different lengths. Check the manufacturer's guidance for sloped installations.",
      "The default 10% waste allowance is a starting estimate. Increase it for sloping or irregular ground, or when inspecting lumber reveals many warped boards. Keep a few spare pickets or panels for later repairs.",
      "Set hole depth according to fence height, soil and local frost depth. The calculator assumes every post, including gate posts, uses the same hole. If gate posts need larger holes, calculate the difference separately. Leave out any gravel drainage layer from the concrete depth.",
      "Budget separately for screws, post caps, stain or paint, delivery and labor. If the calculator asks you to use longer rails, the rails you selected are shorter than at least one fence section; buy longer rails or reduce the post spacing rather than adding unsupported joints."
    ]
  },
  "tile-calculator": {
    "howTo": [
      "Measure each floor or wall that will receive the same tile. Enter the length and width of each surface in feet. Divide an L-shaped room into nonoverlapping rectangles, and for walls enter the width and the height to be tiled. You can add up to 20 surfaces.",
      "Add up the areas you will not cover, such as a fixed kitchen island, a window or a doorway, and enter that total as the area not being tiled. Leave that field at zero if the entire measured surface will be tiled.",
      "Enter the tile dimensions in inches and check the carton for the number of tiles or sheets it contains. Choose a laying pattern, then adjust the waste allowance if your room has many corners, niches or obstacles.",
      "Enter the grout and mortar coverage from the manufacturers' charts. Uncheck either material if you already have it or your installation does not use it. Replace the sample prices with your own and review the quantities before placing an order."
    ],
    "examples": [
      {
        "title": "Tiling a kitchen floor and adjoining hallway",
        "body": [
          "A kitchen floor measures 12 × 10 ft, or 120 sq ft, and the adjoining hallway measures 8 × 5 ft, or 40 sq ft. The combined area is 160 sq ft. Subtracting a 10 sq ft island leaves 150 sq ft to tile.",
          "With 12 × 24 in tiles, each tile covers 288 sq in, or 2 sq ft. The floor needs 150 / 2 = 75 tiles before waste. Adding 10% gives 82.5, which rounds up to 83 tiles. At 8 tiles per box, 83 / 8 = 10.375, so buy 11 boxes containing 88 tiles.",
          "For grout and mortar, the estimated area including 10% is 150 × 1.1 = 165 sq ft. Mortar covering 50 sq ft per bag requires 165 / 50 = 3.3, rounded up to 4 bags. Grout covering 100 sq ft per bag requires 165 / 100 = 1.65, rounded up to 2 bags.",
          "At the example prices, tile costs 11 × $48 = $528, mortar costs 4 × $22 = $88, and grout costs 2 × $18 = $36. The subtotal is $652. Adding 5% sales tax ($32.60) gives a total of $684.60."
        ],
        "code": "Area to tile:       120 + 40 - 10 = 150 sq ft\nTile:               11 boxes × 8 = 88 tiles\nMortar and grout:   4 mortar bags + 2 grout bags\nTotal with tax:     $684.60"
      },
      {
        "title": "A herringbone kitchen backsplash",
        "body": [
          "A backsplash is 10 ft long and 1.5 ft high, giving 15 sq ft. Each 3 × 6 in subway tile covers 18 / 144 = 0.125 sq ft, so the base estimate is 120 tiles.",
          "With the herringbone allowance of 20%, 120 × 1.2 = 144 tiles. If the tile comes in boxes of 44, you need 144 / 44 = 3.27, or 4 full boxes (176 tiles). If the store sells individual tiles, you can buy 144 instead. Box rounding is especially noticeable on small projects like this one."
        ]
      }
    ],
    "method": {
      "heading": "Formula and method",
      "paragraphs": [
        "The calculator adds the areas of all surfaces and subtracts excluded areas once. Tile dimensions are converted from square inches to square feet by dividing by 144. The base tile count and the count with waste are each rounded up separately from the unrounded area calculation.",
        "When tile is sold only in full boxes, the waste-inclusive tile count is divided by the number of tiles per box and rounded up again. If individual tiles are available, the purchase quantity is the waste-inclusive count, and each tile is assumed to cost the box price divided by the tiles per box.",
        "Grout and mortar use the net area increased by the same waste percentage, divided by the coverage entered for each product. The tile estimate does not subtract the area occupied by grout joints, which leaves a small margin. All surfaces combined here are assumed to use the same tile, pattern and installation products."
      ],
      "formula": "Area to tile = sum of (surface length × surface width) − excluded area\nTile area (sq ft) = tile length (in) × tile width (in) / 144\nTiles needed = round up [area to tile / tile area × (1 + waste / 100)]\nBoxes = round up [tiles needed / tiles per box]\nGrout or mortar units = round up [area to tile × (1 + waste / 100) / coverage per unit]\nTotal cost = (tile + grout + mortar) × (1 + sales tax / 100)"
    },
    "useCases": [
      "Ordering floor tile for bathrooms, kitchens, laundry rooms and connected living spaces.",
      "Estimating subway tile or mosaic sheets for kitchen backsplashes and shower walls.",
      "Comparing full-box purchases with individual tiles for a small repair or accent wall.",
      "Preparing a material budget before comparing quotes from tile installers."
    ],
    "tips": [
      "Keep measurements in the requested units. Convert inches to feet by dividing by 12: a wall that is 18 in high is 1.5 ft. Metric measurements in centimeters can be converted to inches by dividing by 2.54.",
      "If a carton lists square feet instead of the number of tiles, divide the coverage by the area of one tile to find the piece count. Check the carton label as well, because the actual dimensions of a tile can differ slightly from its nominal size.",
      "Choose grout coverage using the planned joint width and the depth of the joints. Smaller tiles, wider joints and deeper grout all increase grout use. Mortar coverage changes with the trowel notch, and back-buttering large tiles uses more mortar.",
      "Do not subtract every small window or outlet automatically. Cutting around those openings can waste almost as much tile as covering them would have used. Subtracting only large, regular areas gives a safer estimate.",
      "Buy the full order from the same dye lot when possible, and keep a few spare tiles for future repairs. Run separate calculations for tiles of different sizes, colors or prices.",
      "Check the retailer's return policy before opening extra boxes. Add trim, waterproofing, spacers, subfloor preparation and installation labor to your budget separately."
    ]
  },
};
