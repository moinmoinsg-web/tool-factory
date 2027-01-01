import { getCategoryForSlug } from "@/content/categories";

export type FaqItem = {
  question: string;
  answer: string;
};

export type ToolDefinition = {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  faq: FaqItem[];
  relatedSlugs: string[];
};

/**
 * Content registry for SEO utility tools.
 * Tool Factory Bot appends one ToolDefinition here per daily publish.
 * STOP RULE: never add a tool whose keyword already appears in listExistingKeywords().
 */
export const tools: ToolDefinition[] = [
  {
    slug: "word-counter",
    keyword: "word counter",
    title: "Word Counter",
    description:
      "Count words, characters, sentences, and paragraphs in your text instantly. Free online word counter for writers, students, and marketers.",
    metaTitle: "Word Counter — Free Online Word & Character Counter",
    metaDescription:
      "Free word counter tool. Paste text to count words, characters, sentences, and paragraphs in real time. No signup required.",
    faq: [
      {
        question: "How does the word counter work?",
        answer:
          "Paste or type your text into the box. The tool counts words (whitespace-separated tokens), characters with and without spaces, sentences, and paragraphs as you type.",
      },
      {
        question: "Is this word counter free?",
        answer:
          "Yes. This word counter is free to use with no account or download required. Results stay in your browser.",
      },
      {
        question: "Does the word counter store my text?",
        answer:
          "No. Counting runs entirely in your browser. Your text is not uploaded or saved on our servers.",
      },
      {
        question: "What counts as a word?",
        answer:
          "A word is any sequence of non-whitespace characters. Multiple spaces, tabs, and line breaks are treated as separators and do not inflate the word count.",
      },
    ],
    relatedSlugs: ["fd-calculator", "json-formatter", "xml-to-json-converter", "percentage-calculator", "gpa-calculator"],
  },
  {
    slug: "fd-calculator",
    keyword: "fd calculator",
    title: "FD Calculator",
    description:
      "Calculate the maturity amount and interest earned on a fixed deposit. Enter your deposit, interest rate, term, and compounding frequency to see exactly what your FD will be worth.",
    metaTitle: "FD Calculator — Fixed Deposit Maturity & Interest Calculator",
    metaDescription:
      "Free FD calculator. Find your fixed deposit maturity amount, total interest, and effective yield with monthly, quarterly, half-yearly, or yearly compounding.",
    faq: [
      {
        question: "How is fixed deposit maturity calculated?",
        answer:
          "This FD calculator uses the compound interest formula A = P × (1 + r/n)^(n × t), where P is the deposit, r is the annual rate as a decimal, n is the number of compounding periods per year, and t is the term in years.",
      },
      {
        question: "Which compounding frequency should I choose?",
        answer:
          "Pick the frequency your bank uses. Many banks compound fixed deposits quarterly, but check your deposit terms. More frequent compounding gives a slightly higher maturity amount at the same rate.",
      },
      {
        question: "What is the effective annual yield?",
        answer:
          "The effective annual yield (also called APY) is the real yearly return after compounding. It lets you compare deposits that quote the same rate but compound at different frequencies.",
      },
      {
        question: "Does the FD calculator include tax?",
        answer:
          "No. Results are pre-tax. Interest on fixed deposits is usually taxable, so your take-home return may be lower depending on where you live and your tax bracket.",
      },
      {
        question: "Is this FD calculator free and private?",
        answer:
          "Yes. It is free with no signup, and all calculations run in your browser. Nothing you enter is sent to or stored on our servers.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "margin-calculator", "word-counter", "json-formatter", "xml-to-json-converter"],
  },
  {
    slug: "json-formatter",
    keyword: "json formatter",
    title: "JSON Formatter",
    description:
      "Format, beautify, minify, and validate JSON instantly. Paste your JSON to pretty-print it with clean indentation, sort keys, and spot syntax errors with line and column numbers.",
    metaTitle: "JSON Formatter — Free Online JSON Beautifier & Validator",
    metaDescription:
      "Free JSON formatter and validator. Beautify or minify JSON, choose 2-space, 4-space, or tab indentation, sort keys, and find errors fast. Runs in your browser.",
    faq: [
      {
        question: "What does a JSON formatter do?",
        answer:
          "A JSON formatter takes raw or minified JSON and rewrites it with consistent indentation and line breaks so it is easy to read. This tool can also minify JSON back to a single line and validate that it is correct.",
      },
      {
        question: "How do I format JSON online?",
        answer:
          "Paste your JSON into the input box. The formatted output appears instantly on the right. Choose Beautify or Minify, pick 2 spaces, 4 spaces, or tabs for indentation, then copy or download the result.",
      },
      {
        question: "Does the JSON formatter validate my JSON?",
        answer:
          "Yes. Every input is parsed with the browser's standard JSON parser. If the JSON is invalid, you see the error message along with the line and column where parsing failed, such as a missing comma or an unquoted key.",
      },
      {
        question: "What does the Sort keys option do?",
        answer:
          "Sort keys reorders the properties of every object alphabetically, including nested objects. Array order is kept as-is. This makes it easier to compare two JSON documents or keep config files tidy.",
      },
      {
        question: "Is my JSON data safe?",
        answer:
          "Yes. Formatting and validation run entirely in your browser. Your JSON is never uploaded to or stored on our servers, so it is safe to use with API responses and config files.",
      },
      {
        question: "Why is my JSON invalid?",
        answer:
          "Common causes are trailing commas, single quotes instead of double quotes, unquoted property names, comments, and unescaped characters in strings. Strict JSON does not allow any of these, so fix the spot reported in the error message and try again.",
      },
    ],
    relatedSlugs: ["xml-to-json-converter", "xml-formatter", "json-to-csv-converter", "word-counter", "fd-calculator"],
  },
  {
    slug: "xml-to-json-converter",
    keyword: "xml to json converter",
    title: "XML to JSON Converter",
    description:
      "Convert XML to JSON instantly in your browser. Paste or upload an XML file to get clean, formatted JSON with attributes, repeated elements as arrays, CDATA text, and optional number and boolean detection.",
    metaTitle: "XML to JSON Converter — Free Online XML to JSON Tool",
    metaDescription:
      "Free XML to JSON converter. Paste or upload XML and get pretty-printed JSON with attributes, arrays, and type detection. Fast, private, runs in your browser.",
    faq: [
      {
        question: "How do I convert XML to JSON?",
        answer:
          "Paste your XML into the input box or upload an .xml file. The XML to JSON converter parses it instantly and shows formatted JSON on the right. Adjust the options if needed, then copy the JSON or download it as a .json file.",
      },
      {
        question: "How are XML attributes converted to JSON?",
        answer:
          "Attributes become JSON properties with a prefix so they do not clash with child elements. By default the prefix is @, so <tool id=\"1\"> becomes {\"@id\": 1}. You can change the prefix or turn attributes off entirely.",
      },
      {
        question: "What happens to repeated XML elements?",
        answer:
          "When an element name appears more than once under the same parent, the converter groups those elements into a JSON array. Turn on Always use arrays if you want every child element wrapped in an array for a consistent structure.",
      },
      {
        question: "How is element text handled when an element also has attributes or children?",
        answer:
          "Elements with only text become simple JSON values. If an element has text plus attributes or child elements, the text is stored under the #text key. CDATA sections are treated as plain text.",
      },
      {
        question: "Does the converter detect numbers and booleans?",
        answer:
          "Yes. With Detect numbers & booleans turned on, values like 42, 3.14, true, and false become JSON numbers and booleans. Turn it off to keep every value as a string, which is safer for IDs, zip codes, and phone numbers with leading zeros.",
      },
      {
        question: "Is my XML uploaded to a server?",
        answer:
          "No. Conversion uses your browser's built-in XML parser, so your XML never leaves your device. Nothing is uploaded or stored, making it safe for API responses, feeds, and config files.",
      },
      {
        question: "Why does it say my XML is invalid?",
        answer:
          "XML must be well-formed: every tag needs a matching closing tag, there must be a single root element, attribute values must be quoted, and special characters like & must be escaped as &amp;. Fix the problem described in the error message and the JSON will appear.",
      },
    ],
    relatedSlugs: ["xml-formatter", "json-formatter", "json-to-csv-converter", "word-counter", "fd-calculator"],
  },
  {
    slug: "json-to-csv-converter",
    keyword: "json to csv converter",
    title: "JSON to CSV Converter",
    description:
      "Convert JSON to CSV instantly in your browser. Paste or upload a JSON array of objects to get a clean CSV table with nested objects flattened into columns, your choice of delimiter, and a one-click download that opens in Excel or Google Sheets.",
    metaTitle: "JSON to CSV Converter — Free Online JSON to CSV Tool",
    metaDescription:
      "Free JSON to CSV converter. Paste or upload JSON and get a CSV with flattened nested fields, custom delimiters, and Excel-ready download. Private, runs in your browser.",
    faq: [
      {
        question: "How do I convert JSON to CSV?",
        answer:
          "Paste your JSON into the input box or upload a .json file. The JSON to CSV converter turns each object into a row and each property into a column, and the CSV appears instantly on the right. Copy it or download it as a .csv file.",
      },
      {
        question: "What JSON structure works best?",
        answer:
          "An array of objects, such as [{\"name\":\"Ada\"},{\"name\":\"Linus\"}], converts most cleanly because every object becomes one row. A single object becomes one row, and an object that wraps a single array of records (for example {\"data\": [...]}) is unwrapped automatically.",
      },
      {
        question: "How are nested objects handled?",
        answer:
          "With Flatten nested objects turned on, nested properties become their own columns using dot notation, so {\"stats\":{\"users\":5}} becomes a stats.users column. Turn it off to keep each nested object as a JSON string in a single cell.",
      },
      {
        question: "What happens to arrays inside my JSON?",
        answer:
          "Arrays of simple values like strings and numbers are joined into one cell separated by commas, for example json, developer. Arrays that contain objects are kept as a JSON string in the cell so no data is lost.",
      },
      {
        question: "What if my objects have different keys?",
        answer:
          "The converter collects every key that appears in any object, in the order it first appears, and uses them as the header row. Rows that are missing a key get an empty cell in that column.",
      },
      {
        question: "Can I use a semicolon or tab instead of a comma?",
        answer:
          "Yes. Choose comma, semicolon, tab, or pipe as the delimiter. Semicolons are common in European versions of Excel, and tab-separated output downloads as a .tsv file. Values that contain the delimiter, quotes, or line breaks are quoted automatically.",
      },
      {
        question: "Will the CSV open correctly in Excel?",
        answer:
          "Yes. Downloaded files include a UTF-8 byte order mark so Excel displays accented letters and symbols correctly, and fields are escaped following the standard CSV rules (RFC 4180). The file also imports cleanly into Google Sheets and Numbers.",
      },
      {
        question: "Is my JSON uploaded to a server?",
        answer:
          "No. Parsing and conversion run entirely in your browser, so your JSON never leaves your device. Nothing is uploaded or stored, which makes it safe for API responses, exports, and other private data.",
      },
    ],
    relatedSlugs: ["json-formatter", "xml-to-json-converter", "word-counter"],
  },
  {
    slug: "xml-formatter",
    keyword: "xml formatter",
    title: "XML Formatter",
    description:
      "Format, beautify, minify, and validate XML instantly. Paste or upload XML to pretty-print it with clean indentation, keep comments and CDATA intact, and find syntax errors before they break your app.",
    metaTitle: "XML Formatter — Free Online XML Beautifier & Validator",
    metaDescription:
      "Free XML formatter and validator. Beautify or minify XML with 2-space, 4-space, or tab indentation, keep comments and CDATA, and spot errors fast. Runs in your browser.",
    faq: [
      {
        question: "What does an XML formatter do?",
        answer:
          "An XML formatter takes compact or messy XML and rewrites it with one element per line and consistent indentation so the structure is easy to read. This tool can also minify XML back to a single line and checks that the XML is well-formed.",
      },
      {
        question: "How do I format XML online?",
        answer:
          "Paste your XML into the input box or upload an .xml file. The formatted XML appears instantly on the right. Choose Beautify or Minify, pick 2 spaces, 4 spaces, or tabs for indentation, then copy the result or download it as an .xml file.",
      },
      {
        question: "Is an XML formatter the same as an XML beautifier or pretty printer?",
        answer:
          "Yes. XML formatter, XML beautifier, and XML pretty printer all describe the same thing: adding line breaks and indentation to make XML readable without changing its data. Minifying is the reverse and removes the whitespace between tags.",
      },
      {
        question: "Does the XML formatter validate my XML?",
        answer:
          "Yes. Every input is parsed with your browser's built-in XML parser. If the XML is not well-formed, for example a tag is not closed, an attribute is unquoted, or an ampersand is not escaped, you see the parser's error message instead of output.",
      },
      {
        question: "Are comments, CDATA, and the XML declaration kept?",
        answer:
          "Yes. The XML declaration, DOCTYPE, processing instructions, and CDATA sections are preserved exactly. Comments are kept by default, and you can turn off Keep comments to strip them, which is handy when minifying.",
      },
      {
        question: "What does Self-close empty tags do?",
        answer:
          "With Self-close empty tags on, elements with no content are written as <item/>. Turn it off to write them as <item></item>. Both forms mean the same thing to XML parsers, so choose whichever your project or team style prefers.",
      },
      {
        question: "Will formatting change my XML data?",
        answer:
          "Formatting only changes the whitespace between tags. Element names, attributes, text values, and CDATA content stay the same. Leading and trailing spaces around text inside an element are trimmed, so if exact whitespace matters inside a value, wrap it in CDATA.",
      },
      {
        question: "Is my XML uploaded to a server?",
        answer:
          "No. Formatting and validation run entirely in your browser, so your XML never leaves your device. Nothing is uploaded or stored, which makes it safe for API responses, SOAP messages, sitemaps, and config files.",
      },
    ],
    relatedSlugs: ["xml-to-json-converter", "json-formatter", "json-to-csv-converter", "word-counter"],
  },
  {
    slug: "percentage-calculator",
    keyword: "percentage calculator",
    title: "Percentage Calculator",
    description:
      "Work out any percentage in seconds: find X% of a number, what percent one number is of another, percentage increase or decrease, add or subtract a percentage, reverse percentages, and percentage difference. Every answer shows the formula used.",
    metaTitle: "Percentage Calculator — Free Online % Calculator with Formulas",
    metaDescription:
      "Free percentage calculator. Find X% of Y, what percent X is of Y, percentage increase or decrease, reverse percentages, and percentage difference, with formulas shown.",
    faq: [
      {
        question: "How do I calculate a percentage of a number?",
        answer:
          "Divide the percentage by 100 and multiply by the number. For example, 20% of 150 is 20 ÷ 100 × 150 = 30. Enter the percentage and the number in the first box of the calculator to get the answer instantly.",
      },
      {
        question: "How do I find what percent one number is of another?",
        answer:
          "Divide the part by the whole and multiply by 100. For example, 30 out of 120 is 30 ÷ 120 × 100 = 25%. This is the formula for test scores, completion rates, and shares of a total.",
      },
      {
        question: "How do I calculate percentage increase or decrease?",
        answer:
          "Subtract the original value from the new value, divide by the original value, and multiply by 100. Going from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% increase. A negative result means a percentage decrease.",
      },
      {
        question: "What is the difference between percentage change and percentage difference?",
        answer:
          "Percentage change compares a new value to an original value, so direction matters. Percentage difference compares two values with no starting point: the absolute difference is divided by their average. For 10 and 15 the percentage difference is 5 ÷ 12.5 × 100 = 40%.",
      },
      {
        question: "How do I add or subtract a percentage from a number?",
        answer:
          "To add a percentage, multiply by 1 plus the percentage as a decimal: 50 + 15% is 50 × 1.15 = 57.5. To subtract, multiply by 1 minus the decimal: 50 − 15% is 50 × 0.85 = 42.5. This is handy for tax, tips, markups, and discounts.",
      },
      {
        question: "How do I find the original number from a percentage?",
        answer:
          "Divide the known part by the percentage as a decimal. If 45 is 60% of a number, the number is 45 ÷ 0.60 = 75. Use this reverse percentage calculation to find a pre-discount price or a total from a partial amount.",
      },
      {
        question: "Why is a 50% increase followed by a 50% decrease not the same value?",
        answer:
          "Each percentage is applied to a different base. 100 increased by 50% is 150, but 50% of 150 is 75, so decreasing gives 75, not 100. Percentage changes compound, so always check which value the percentage is based on.",
      },
      {
        question: "Is this percentage calculator free and private?",
        answer:
          "Yes. The calculator is free with no signup, and all calculations run in your browser. The numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["cm-to-inches", "margin-calculator", "gpa-calculator", "date-calculator", "fd-calculator", "word-counter", "ratio-calculator"],
  },
  {
    slug: "margin-calculator",
    keyword: "margin calculator",
    title: "Margin Calculator",
    description:
      "Calculate gross margin, markup, and profit from cost and selling price, find the selling price you need for a target margin, work out the maximum cost you can afford, and convert between margin and markup. Every result shows the formula used.",
    metaTitle: "Margin Calculator — Free Profit Margin & Markup Calculator",
    metaDescription:
      "Free margin calculator. Enter cost and price to get gross margin, markup, and profit, find the price for a target margin, and convert margin to markup instantly.",
    faq: [
      {
        question: "How do I calculate profit margin?",
        answer:
          "Subtract the cost from the selling price to get gross profit, divide the profit by the selling price, and multiply by 100. For an item that costs $60 and sells for $100, the margin is (100 − 60) ÷ 100 × 100 = 40%.",
      },
      {
        question: "What is the difference between margin and markup?",
        answer:
          "Both use the same profit, but margin divides it by the selling price while markup divides it by the cost. A $60 item sold for $100 has a 40% margin but a 66.67% markup. Margin can never reach 100%, while markup has no upper limit.",
      },
      {
        question: "How do I find the selling price for a target margin?",
        answer:
          "Divide the cost by 1 minus the target margin as a decimal. To earn a 40% margin on a $60 cost, the price is 60 ÷ (1 − 0.40) = $100. Adding 40% to the cost ($84) would only give a 28.6% margin, which is a common pricing mistake.",
      },
      {
        question: "How do I convert markup to margin?",
        answer:
          "Margin = markup ÷ (100 + markup) × 100. A 50% markup equals a 33.33% margin, and a 100% markup equals a 50% margin. To go the other way, markup = margin ÷ (100 − margin) × 100.",
      },
      {
        question: "Is this a gross margin or net margin calculator?",
        answer:
          "It calculates gross margin: selling price minus the direct cost of the product or service. Net margin also subtracts overheads such as rent, salaries, marketing, and taxes. To estimate net margin, enter your fully loaded cost per unit as the cost.",
      },
      {
        question: "What is a good profit margin?",
        answer:
          "It depends on the industry. Grocery and retail often run gross margins of 20–40%, restaurants around 60–70% on food cost, and software or digital products 70–90%. Compare your margin with businesses that have a similar cost structure rather than using a single target.",
      },
      {
        question: "Why does my margin show as negative?",
        answer:
          "A negative margin means the selling price is lower than the cost, so each sale loses money. Raise the price, reduce the cost, or use the target margin box to see the minimum price needed to break even or reach your goal.",
      },
      {
        question: "Is this margin calculator free and private?",
        answer:
          "Yes. The calculator is free with no signup, and every calculation runs in your browser. The prices and costs you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "fd-calculator", "json-to-csv-converter", "ratio-calculator"],
  },
  {
    slug: "gpa-calculator",
    keyword: "gpa calculator",
    title: "GPA Calculator",
    description:
      "Calculate your semester GPA from letter grades and credit hours on the standard 4.0 scale, see weighted GPA for Honors and AP/IB classes, combine it with previous terms for a cumulative GPA, and find the GPA you need to reach a target. Every result shows the formula used.",
    metaTitle: "GPA Calculator — Free Weighted & Cumulative GPA Calculator",
    metaDescription:
      "Free GPA calculator. Enter letter grades and credits to get your unweighted and weighted GPA on a 4.0 scale, cumulative GPA, and the GPA needed to hit your target.",
    faq: [
      {
        question: "How do I calculate my GPA?",
        answer:
          "Convert each letter grade to grade points (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0), multiply by the course credits, add the results, and divide by the total credits. For an A in a 3-credit class and a B in a 4-credit class, GPA = (4.0 × 3 + 3.0 × 4) ÷ 7 = 3.43.",
      },
      {
        question: "What GPA scale does this calculator use?",
        answer:
          "It uses the common US 4.0 scale with plus and minus grades: A+ and A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, and F = 0. Some schools give A+ a 4.3, so check your school's handbook if your result needs to match an official transcript.",
      },
      {
        question: "What is the difference between weighted and unweighted GPA?",
        answer:
          "Unweighted GPA treats every class the same on a 4.0 scale. Weighted GPA adds bonus points for harder classes, commonly +0.5 for Honors and +1.0 for AP or IB, so an A in an AP class counts as 5.0. Colleges often recalculate GPA themselves, so it is useful to know both numbers.",
      },
      {
        question: "Why do credit hours matter in GPA?",
        answer:
          "GPA is a credit-weighted average, so a 4-credit course affects it more than a 1-credit course. A C in a 4-credit lab lowers your GPA four times as much as a C in a 1-credit elective. Enter the credit hours shown on your schedule or transcript for each course.",
      },
      {
        question: "How do I calculate cumulative GPA?",
        answer:
          "Multiply your previous cumulative GPA by your previous credits to get total quality points, add this term's quality points, and divide by all credits combined. With a 3.2 GPA over 60 credits and a 3.6 term over 15 credits, cumulative GPA = (3.2 × 60 + 3.6 × 15) ÷ 75 = 3.28.",
      },
      {
        question: "How can I find the GPA I need to reach a target?",
        answer:
          "Use the target box: required GPA = (target × total credits after the remaining courses − current GPA × completed credits) ÷ remaining credits. If the answer is above 4.0, the target cannot be reached on an unweighted scale in that many credits.",
      },
      {
        question: "Do pass/fail or withdrawn classes count toward GPA?",
        answer:
          "Usually not. Pass/fail, audit, and withdrawn (W) courses generally carry no grade points, so leave them out of the calculator. A failing grade (F) does count as 0 points at most schools, and repeated courses may replace the earlier grade depending on your school's policy.",
      },
      {
        question: "Is this GPA calculator free and private?",
        answer:
          "Yes. The calculator is free with no signup, and every calculation runs in your browser. Your courses and grades are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "word-counter", "margin-calculator", "date-calculator"],
  },
  {
    slug: "date-calculator",
    keyword: "date calculator",
    title: "Date Calculator",
    description:
      "Calculate the number of days between two dates, add or subtract days, weeks, months, or years, find the day of the week for any date, and work out exact age in years, months, and days. Every result shows the formula used.",
    metaTitle: "Date Calculator — Days Between Dates, Add/Subtract & Age",
    metaDescription:
      "Free date calculator. Find days between two dates, add or subtract days/weeks/months/years, see the weekday, and calculate exact age. Runs in your browser.",
    faq: [
      {
        question: "How do I calculate the number of days between two dates?",
        answer:
          "Enter a start date and an end date. The calculator subtracts the start from the end using calendar days, so the same date returns 0. Going from January 1 to January 31 is 30 days. A negative result means the end date is earlier than the start.",
      },
      {
        question: "What is the difference between calendar days and business days?",
        answer:
          "Calendar days count every day, including weekends. Business days skip Saturdays and Sundays. Holidays are not excluded because they vary by country and company, so adjust manually if your schedule has public holidays off.",
      },
      {
        question: "How do I add or subtract days, weeks, months, or years from a date?",
        answer:
          "Choose a starting date, pick Add or Subtract, enter an amount, and select the unit. Adding 30 days to March 1 gives March 31. Adding months and years clamps to the last valid day of the month, so January 31 plus one month becomes February 28 (or 29 in a leap year).",
      },
      {
        question: "How does the age calculator work?",
        answer:
          "Enter a birth date and an as-of date. Age is broken into full years, then remaining months, then remaining days. You also get the total number of calendar days lived. This matches how most people talk about age rather than using a raw day count alone.",
      },
      {
        question: "Does the date calculator include the end date?",
        answer:
          "The day count is the difference between the two calendar dates, so the start and end on the same day is 0. If you need an inclusive count of both endpoints (common for hotel nights vs. stay length), add 1 to the calendar-day result.",
      },
      {
        question: "Which calendar and timezone does it use?",
        answer:
          "It uses the Gregorian calendar and your device local timezone for interpreting the date picker values. Calculations are done on calendar dates (year-month-day), not on clock times, so daylight saving changes do not shift the day count.",
      },
      {
        question: "Can I find what day of the week a date falls on?",
        answer:
          "Yes. Enter any date in the weekday box to see the full weekday name and long-form date. This is useful for planning events, checking historical dates, and verifying deadlines.",
      },
      {
        question: "Is this date calculator free and private?",
        answer:
          "Yes. The calculator is free with no signup, and every calculation runs in your browser. The dates you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "gpa-calculator", "fd-calculator", "word-counter", "cm-to-inches"],
  },
  {
    slug: "cm-to-inches",
    keyword: "cm to inches",
    title: "CM to Inches Converter",
    description:
      "Convert centimeters to inches and inches to centimeters instantly. Enter cm to get exact inches (and feet + inches), convert inches back to cm/mm/m, or turn feet and inches into centimeters. Every result shows the formula used.",
    metaTitle: "CM to Inches Converter — Free Centimeters to Inches Calculator",
    metaDescription:
      "Free cm to inches converter. Convert centimeters to inches, inches to cm, and feet+inches to centimeters with exact 2.54 factor. Runs in your browser.",
    faq: [
      {
        question: "How do I convert cm to inches?",
        answer:
          "Divide the length in centimeters by 2.54. For example, 30 cm ÷ 2.54 = 11.811 inches. This tool uses the international inch definition where 1 inch equals exactly 2.54 centimeters.",
      },
      {
        question: "How do I convert inches to cm?",
        answer:
          "Multiply the length in inches by 2.54. For example, 12 inches × 2.54 = 30.48 cm. The same factor works for fractional inches such as 5.5 in → 13.97 cm.",
      },
      {
        question: "Why is the conversion factor 2.54?",
        answer:
          "Since 1959, the international yard and pound agreement defined 1 inch as exactly 25.4 millimeters, which is 2.54 centimeters. Using this exact constant keeps results consistent with scientific and engineering practice.",
      },
      {
        question: "How do I convert cm to feet and inches?",
        answer:
          "First convert cm to total inches (cm ÷ 2.54). Then divide by 12 for whole feet and take the remainder as leftover inches. Example: 180 cm → 70.866 in → 5 ft 10.866 in.",
      },
      {
        question: "How do I convert height from feet and inches to cm?",
        answer:
          "Convert feet to inches (feet × 12), add the leftover inches, then multiply by 2.54. A height of 5 ft 10 in is (5 × 12 + 10) × 2.54 = 177.8 cm.",
      },
      {
        question: "Is 1 inch exactly 2.54 cm?",
        answer:
          "Yes. The modern international inch is defined as exactly 2.54 cm. Older local inch definitions varied slightly, but for everyday measurement, science, and manufacturing you should use 2.54.",
      },
      {
        question: "How many inches are in 100 cm?",
        answer:
          "100 cm ÷ 2.54 ≈ 39.3701 inches, which is about 3 ft 3.37 in. One meter (100 cm) is often remembered as roughly 39.37 inches.",
      },
      {
        question: "Is this cm to inches converter free and private?",
        answer:
          "Yes. The converter is free with no signup, and every calculation runs in your browser. The numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "date-calculator", "fd-calculator", "margin-calculator", "gpa-calculator"],
  },
  {
    slug: "kg-to-lbs",
    keyword: "kg to lbs",
    title: "KG to LBS Converter",
    description:
      "Convert kilograms to pounds and pounds to kilograms instantly. Enter kg to get exact lbs (and pounds + ounces), or turn lbs into kg, grams, and stone. Every result shows the formula used.",
    metaTitle: "KG to LBS Converter — Free Kilograms to Pounds Calculator",
    metaDescription:
      "Free kg to lbs converter. Convert kilograms to pounds, lbs to kg, grams and stone using the exact 0.45359237 factor. Runs in your browser.",
    faq: [
      {
        question: "How do I convert kg to lbs?",
        answer:
          "Divide the mass in kilograms by 0.45359237, or multiply by about 2.20462. For example, 70 kg ÷ 0.45359237 = 154.324 lbs.",
      },
      {
        question: "How do I convert lbs to kg?",
        answer:
          "Multiply the pounds by 0.45359237. For example, 150 lbs × 0.45359237 = 68.039 kg.",
      },
      {
        question: "How many pounds are in 1 kilogram?",
        answer:
          "One kilogram equals about 2.2046 pounds (2 lb 3.27 oz). The exact value is 1 ÷ 0.45359237 = 2.20462262 lb.",
      },
      {
        question: "Is the pound defined exactly in kilograms?",
        answer:
          "Yes. Since the 1959 international yard and pound agreement, 1 avoirdupois pound is exactly 0.45359237 kg. This tool uses that exact constant.",
      },
      {
        question: "How do I convert kg to pounds and ounces?",
        answer:
          "Convert kg to decimal pounds first, keep the whole number as pounds, then multiply the decimal remainder by 16 to get ounces. 70 kg is 154 lb 5.18 oz.",
      },
      {
        question: "Is a quick mental conversion possible?",
        answer:
          "Double the kilograms and add 10 percent of that result. For 50 kg: 100 + 10 = 110 lbs, close to the exact 110.23 lbs.",
      },
      {
        question: "How many kg is a stone?",
        answer:
          "One stone is 14 pounds, which is 6.35029318 kg. Enter pounds in the second converter to see the stone value.",
      },
      {
        question: "Is this kg to lbs converter free and private?",
        answer:
          "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["cm-to-inches", "percentage-calculator", "gpa-calculator", "date-calculator", "margin-calculator"],
  },
  {
    slug: "km-to-miles",
    keyword: "km to miles",
    title: "KM to Miles Converter",
    description:
      "Convert kilometers to miles and miles to kilometers instantly. Enter km to get exact miles (and feet), or turn miles into km and meters. Every result shows the formula used.",
    metaTitle: "KM to Miles Converter — Free Kilometers to Miles Calculator",
    metaDescription:
      "Free km to miles converter. Convert kilometers to miles and miles to km using the exact 1.609344 factor. Includes a quick reference table. Runs in your browser.",
    faq: [
      {
        question: "How do I convert km to miles?",
        answer:
          "Divide the distance in kilometers by 1.609344, or multiply by about 0.621371. For example, 10 km ÷ 1.609344 = 6.2137 miles.",
      },
      {
        question: "How do I convert miles to km?",
        answer:
          "Multiply the miles by 1.609344. For example, 26.2 miles × 1.609344 = 42.164 km.",
      },
      {
        question: "How many miles are in 1 kilometer?",
        answer:
          "One kilometer equals about 0.6214 miles. The exact value is 1 ÷ 1.609344 = 0.62137119 miles.",
      },
      {
        question: "Is a mile defined exactly in kilometers?",
        answer:
          "Yes. Since the 1959 international yard and pound agreement, the international mile is exactly 1.609344 km (1,609.344 meters). This tool uses that exact constant.",
      },
      {
        question: "How many miles is a 5K, 10K, or marathon?",
        answer:
          "A 5K is 3.107 miles, a 10K is 6.214 miles, a half marathon (21.0975 km) is 13.109 miles, and a marathon (42.195 km) is 26.219 miles.",
      },
      {
        question: "Is there a quick mental conversion from km to miles?",
        answer:
          "Multiply the kilometers by 0.6, or halve them and add a tenth of the original. For 100 km: 60 miles, close to the exact 62.14 miles.",
      },
      {
        question: "How many feet are in a kilometer?",
        answer:
          "One kilometer is about 3,280.84 feet. The converter shows the feet equivalent under the miles result.",
      },
      {
        question: "Is this km to miles converter free and private?",
        answer:
          "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["kg-to-lbs", "cm-to-inches", "percentage-calculator", "date-calculator", "margin-calculator"],
  },
  {
    slug: "celsius-to-fahrenheit",
    keyword: "celsius to fahrenheit",
    title: "Celsius to Fahrenheit Converter",
    description:
      "Convert Celsius to Fahrenheit and Fahrenheit to Celsius instantly. Enter a temperature to get exact °F, °C and Kelvin values, with the formula shown for every result.",
    metaTitle: "Celsius to Fahrenheit Converter — Free °C to °F Calculator",
    metaDescription:
      "Free Celsius to Fahrenheit converter. Convert °C to °F and °F to °C with the exact formula, plus a quick reference table. Runs in your browser.",
    faq: [
      {
        question: "How do I convert Celsius to Fahrenheit?",
        answer:
          "Multiply the Celsius temperature by 9/5 (1.8) and add 32. For example, 25 \u00b0C \u00d7 1.8 + 32 = 77 \u00b0F.",
      },
      {
        question: "How do I convert Fahrenheit to Celsius?",
        answer:
          "Subtract 32 from the Fahrenheit temperature, then multiply by 5/9. For example, (77 \u2212 32) \u00d7 5/9 = 25 \u00b0C.",
      },
      {
        question: "What is 0 \u00b0C in Fahrenheit?",
        answer:
          "0 \u00b0C is 32 \u00b0F, the freezing point of water at standard atmospheric pressure.",
      },
      {
        question: "What is 100 \u00b0C in Fahrenheit?",
        answer:
          "100 \u00b0C is 212 \u00b0F, the boiling point of water at sea level.",
      },
      {
        question: "What is normal body temperature in Celsius and Fahrenheit?",
        answer:
          "Average body temperature is about 37 \u00b0C, which equals 98.6 \u00b0F.",
      },
      {
        question: "At what temperature are Celsius and Fahrenheit equal?",
        answer:
          "They are equal at \u221240 degrees: \u221240 \u00b0C = \u221240 \u00b0F.",
      },
      {
        question: "Is there a quick mental trick for Celsius to Fahrenheit?",
        answer:
          "Double the Celsius value and add 30. For 20 \u00b0C that gives 70 \u00b0F, close to the exact 68 \u00b0F. It works best for everyday temperatures.",
      },
      {
        question: "Is this Celsius to Fahrenheit converter free and private?",
        answer:
          "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["km-to-miles", "kg-to-lbs", "cm-to-inches", "percentage-calculator", "date-calculator"],
  },
  {
    slug: "fahrenheit-to-celsius",
    keyword: "fahrenheit to celsius",
    title: "Fahrenheit to Celsius Converter",
    description:
      "Convert Fahrenheit to Celsius instantly. Enter a temperature in \u00b0F to get exact \u00b0C and Kelvin values, with the formula shown and a quick reference table for common temperatures.",
    metaTitle: "Fahrenheit to Celsius Converter \u2014 Free \u00b0F to \u00b0C Calculator",
    metaDescription:
      "Free Fahrenheit to Celsius converter. Convert \u00b0F to \u00b0C with the exact formula, plus a reference table for oven, weather and body temperatures. Runs in your browser.",
    faq: [
      {
        question: "How do I convert Fahrenheit to Celsius?",
        answer:
          "Subtract 32 from the Fahrenheit temperature, then multiply by 5/9. For example, (77 \u2212 32) \u00d7 5/9 = 25 \u00b0C.",
      },
      {
        question: "What is the formula for Fahrenheit to Celsius?",
        answer: "\u00b0C = (\u00b0F \u2212 32) \u00d7 5/9. Equivalently, \u00b0C = (\u00b0F \u2212 32) \u00f7 1.8.",
      },
      {
        question: "What is 32 \u00b0F in Celsius?",
        answer: "32 \u00b0F is 0 \u00b0C, the freezing point of water at standard atmospheric pressure.",
      },
      {
        question: "What is 212 \u00b0F in Celsius?",
        answer: "212 \u00b0F is 100 \u00b0C, the boiling point of water at sea level.",
      },
      {
        question: "What is 98.6 \u00b0F in Celsius?",
        answer: "98.6 \u00b0F is 37 \u00b0C, the commonly cited average human body temperature.",
      },
      {
        question: "What is 350 \u00b0F in Celsius for baking?",
        answer: "350 \u00b0F is about 177 \u00b0C. Many recipes round this to 175 \u00b0C or 180 \u00b0C.",
      },
      {
        question: "Is there a quick mental trick for Fahrenheit to Celsius?",
        answer:
          "Subtract 30 and halve the result. For 70 \u00b0F that gives 20 \u00b0C, close to the exact 21.1 \u00b0C. It works best for everyday temperatures.",
      },
      {
        question: "Is this Fahrenheit to Celsius converter free and private?",
        answer:
          "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["celsius-to-fahrenheit", "km-to-miles", "kg-to-lbs", "cm-to-inches", "percentage-calculator"],
  },
  {
    slug: "acres-to-square-feet",
    keyword: "acres to square feet",
    title: "Acres to Square Feet Converter",
    description:
      "Convert acres to square feet instantly, and square feet back to acres. Also see square meters, hectares and square yards, with the formula shown and a quick reference table for common lot sizes.",
    metaTitle: "Acres to Square Feet Converter \u2014 Free Acre to sq ft Calculator",
    metaDescription:
      "Free acres to square feet converter. Convert acres to sq ft, sq ft to acres, hectares and square meters with the exact 43,560 factor. Runs in your browser.",
    faq: [
      {
        question: "How many square feet are in an acre?",
        answer: "There are exactly 43,560 square feet in one international acre.",
      },
      {
        question: "How do I convert acres to square feet?",
        answer:
          "Multiply the number of acres by 43,560. For example, 2.5 acres \u00d7 43,560 = 108,900 square feet.",
      },
      {
        question: "How do I convert square feet to acres?",
        answer:
          "Divide the square footage by 43,560. For example, 10,000 sq ft \u00f7 43,560 = 0.2296 acres.",
      },
      {
        question: "How many square feet are in half an acre?",
        answer: "Half an acre is 21,780 square feet.",
      },
      {
        question: "How many acres is a football field?",
        answer:
          "An American football field including end zones (360 \u00d7 160 ft = 57,600 sq ft) is about 1.32 acres.",
      },
      {
        question: "How many square meters are in an acre?",
        answer: "One acre is about 4,046.86 square meters, or roughly 0.4047 hectares.",
      },
      {
        question: "Is a US survey acre different from an international acre?",
        answer:
          "The two differ by only about two parts per million. For everyday land measurement, 43,560 sq ft per acre is the standard figure used here.",
      },
      {
        question: "Is this acres to square feet converter free and private?",
        answer:
          "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["square-footage-calculator", "km-to-miles", "cm-to-inches", "kg-to-lbs", "percentage-calculator", "date-calculator"],
  },
  {
    slug: "pounds-to-ounces",
    keyword: "pounds to ounces",
    title: "Pounds to Ounces Converter",
    description:
      "Convert pounds to ounces instantly, and ounces back to pounds. See the result in grams and as pounds plus ounces, with the formula shown and a quick reference table for common weights.",
    metaTitle: "Pounds to Ounces Converter \u2014 Free lb to oz Calculator",
    metaDescription:
      "Free pounds to ounces converter. Convert lb to oz and oz to lb using the exact 16 ounces per pound factor, with grams and a quick table. Runs in your browser.",
    faq: [
      { question: "How many ounces are in a pound?", answer: "There are exactly 16 ounces in one pound (avoirdupois)." },
      { question: "How do I convert pounds to ounces?", answer: "Multiply the number of pounds by 16. For example, 2.5 lb \u00d7 16 = 40 oz." },
      { question: "How do I convert ounces to pounds?", answer: "Divide the ounces by 16. For example, 40 oz \u00f7 16 = 2.5 lb, or 2 lb 8 oz." },
      { question: "How many ounces are in half a pound?", answer: "Half a pound is 8 ounces." },
      { question: "How many ounces are in 5 pounds?", answer: "5 pounds is 80 ounces (5 \u00d7 16)." },
      { question: "How many grams is one ounce?", answer: "One ounce is exactly 28.349523125 grams, so one pound is about 453.59 grams." },
      { question: "Are fluid ounces the same as ounces of weight?", answer: "No. This converter uses ounces of weight (mass). Fluid ounces measure volume, and the weight of a fluid ounce depends on the liquid." },
      { question: "Is this pounds to ounces converter free and private?", answer: "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server." },
    ],
    relatedSlugs: ["kg-to-lbs", "acres-to-square-feet", "km-to-miles", "cm-to-inches", "percentage-calculator"],
  },
  {
    slug: "1rm-calculator",
    keyword: "1rm calculator",
    title: "1RM Calculator",
    description:
      "Estimate your one-rep max (1RM) from any set of 1 to 30 reps. Compare the Epley, Brzycki, Lombardi, O'Conner, Mayhew and Wathan formulas, see the average, and get a training percentage chart in lb or kg.",
    metaTitle: "1RM Calculator \u2014 Free One Rep Max Calculator (lb & kg)",
    metaDescription:
      "Free 1RM calculator. Estimate your one-rep max for squat, bench or deadlift with six formulas (Epley, Brzycki and more) plus a percentage chart. Runs in your browser.",
    faq: [
      { question: "What is a 1RM?", answer: "Your one-rep max (1RM) is the heaviest weight you can lift for a single repetition with proper form on a given exercise." },
      { question: "How do you calculate 1RM?", answer: "Use a formula that estimates 1RM from a lighter set. The Epley formula is 1RM = weight \u00d7 (1 + reps \u00f7 30). For example, 200 lb for 5 reps gives 200 \u00d7 (1 + 5/30) \u2248 233 lb." },
      { question: "What is the Brzycki formula?", answer: "Brzycki estimates 1RM as weight \u00d7 36 \u00f7 (37 \u2212 reps). It is popular for sets of about 10 reps or fewer." },
      { question: "Which 1RM formula is most accurate?", answer: "No single formula is best for everyone. They agree closely at low reps (2 to 6) and drift apart at higher reps, which is why this calculator shows several and their average." },
      { question: "How many reps should I use to estimate my 1RM?", answer: "Sets of 2 to 6 reps give the most reliable estimates. Accuracy falls off above about 10 reps, and this calculator accepts up to 30." },
      { question: "Is it safe to test a true 1RM?", answer: "Maximal lifts carry more injury risk, especially without a spotter. Estimating 1RM from a submaximal set is a safer way to set training loads." },
      { question: "What percentage of 1RM should I train at?", answer: "Strength work is commonly done at 80 to 95 percent of 1RM for low reps, while hypertrophy work is often around 65 to 80 percent. The chart on this page shows each percentage in your weight unit." },
      { question: "Is this 1RM calculator free and private?", answer: "Yes. It is free with no signup, and every calculation runs in your browser. Numbers you enter are never sent to or stored on a server." },
    ],
    relatedSlugs: ["percentage-calculator", "kg-to-lbs", "pounds-to-ounces", "gpa-calculator", "date-calculator"],
  },
  {
    slug: "sql-formatter",
    keyword: "sql formatter",
    title: "SQL Formatter",
    description:
      "Format, beautify and minify SQL queries online. Paste messy SQL to get clean, indented code with uppercase keywords, readable JOINs and one clause per line, right in your browser.",
    metaTitle: "SQL Formatter \u2014 Free Online SQL Beautifier & Minifier",
    metaDescription:
      "Free SQL formatter. Beautify or minify SQL queries with custom indentation and keyword case. Works with SELECT, JOIN, subqueries and more. Runs in your browser.",
    faq: [
      { question: "What does a SQL formatter do?", answer: "A SQL formatter rewrites a query with consistent line breaks, indentation and keyword casing so it is easier to read, review and debug. It does not change what the query does." },
      { question: "How do I format SQL online with this tool?", answer: "Paste your query into the input box. The formatted result appears instantly on the right. Pick an indent size and keyword case, then click Copy." },
      { question: "Can it minify SQL too?", answer: "Yes. Switch the mode to Minify to strip comments and extra whitespace and collapse the query onto a single line." },
      { question: "Does formatting change my query results?", answer: "No. Only whitespace and the case of SQL keywords change. Table names, column names and string literals are left exactly as you typed them." },
      { question: "Which SQL dialects are supported?", answer: "The formatter works on common ANSI SQL used by MySQL, PostgreSQL, SQL Server, SQLite and Oracle, including SELECT, JOIN, GROUP BY, subqueries, INSERT, UPDATE and DELETE statements." },
      { question: "Should SQL keywords be uppercase?", answer: "Uppercase keywords are a widespread convention because they stand out from table and column names, but it is a style choice. You can choose uppercase, lowercase or keep your original case." },
      { question: "Does it handle multiple statements and comments?", answer: "Yes. Statements separated by semicolons are formatted one after another, and -- line comments and /* block */ comments are preserved in Beautify mode." },
      { question: "Is my SQL sent to a server?", answer: "No. Formatting runs entirely in your browser, so your queries and data never leave your device." },
    ],
    relatedSlugs: ["json-formatter", "xml-formatter", "json-to-csv-converter", "xml-to-json-converter", "word-counter"],
  },
  {
    slug: "markup-calculator",
    keyword: "markup calculator",
    title: "Markup Calculator",
    description:
      "Calculate markup percentage from cost and selling price, find the selling price for a target markup, or work backwards to cost. See profit and gross margin alongside every result, with the formula shown.",
    metaTitle: "Markup Calculator \u2014 Free Markup, Price & Profit Calculator",
    metaDescription:
      "Free markup calculator. Find markup % from cost and price, the selling price for a target markup, or the cost behind a price. Shows profit and margin. Runs in your browser.",
    faq: [
      { question: "What is markup?", answer: "Markup is the percentage you add on top of an item's cost to get its selling price. A $60 item sold for $90 has a $30 profit, which is a 50% markup on cost." },
      { question: "How do I calculate markup percentage?", answer: "Subtract cost from the selling price, divide by cost, then multiply by 100. Markup % = (Price - Cost) / Cost x 100." },
      { question: "How do I find the selling price from a markup?", answer: "Multiply cost by one plus the markup as a decimal. For a 40% markup on $50 cost, the price is 50 x 1.40 = $70." },
      { question: "What is the difference between markup and margin?", answer: "Markup is profit divided by cost; margin is profit divided by selling price. The same sale always has a lower margin than markup, for example a 50% markup equals a 33.33% margin." },
      { question: "Can markup be over 100%?", answer: "Yes. If you sell something for more than double its cost, the markup is above 100%. Margin, by contrast, can never reach 100%." },
      { question: "How do I work out cost from price and markup?", answer: "Divide the selling price by one plus the markup as a decimal. A $150 price with a 50% markup means a cost of 150 / 1.5 = $100." },
      { question: "What markup should I use for my business?", answer: "It depends on your industry, overheads and competition. Retail often uses 50% or more, while high-volume sellers accept lower markups. Check that your margin covers expenses." },
      { question: "Is my data stored anywhere?", answer: "No. All calculations run in your browser and nothing you enter is sent to a server." },
    ],
    relatedSlugs: ["margin-calculator", "percentage-calculator", "gpa-calculator", "date-calculator", "word-counter"],
  },
  {
    slug: "diff-checker",
    keyword: "diff checker",
    title: "Diff Checker",
    description:
      "Compare two blocks of text or code side by side and see exactly which lines were added or removed. Free online diff checker with ignore-case and ignore-whitespace options, running in your browser.",
    metaTitle: "Diff Checker \u2014 Free Online Text & Code Compare Tool",
    metaDescription:
      "Free diff checker. Paste two texts or code snippets to instantly highlight added and removed lines. Ignore case or whitespace. Runs in your browser, nothing is uploaded.",
    faq: [
      { question: "What is a diff checker?", answer: "A diff checker compares two pieces of text and highlights the differences between them, showing which lines were added, removed or left unchanged." },
      { question: "How do I compare two texts online?", answer: "Paste the original text in the left box and the changed text in the right box. The differences appear instantly below, with added lines in green and removed lines in red." },
      { question: "Can I compare code with this tool?", answer: "Yes. It works on any plain text including source code, JSON, YAML, config files, SQL and documents. Lines are compared exactly as written unless you enable an ignore option." },
      { question: "What does ignore whitespace do?", answer: "It treats runs of spaces and tabs as a single space and trims line ends, so lines that only differ in indentation or spacing are counted as unchanged." },
      { question: "What does ignore case do?", answer: "It compares lines without regard to uppercase or lowercase letters, so Hello and hello are treated as the same line." },
      { question: "How does the comparison work?", answer: "The tool finds the longest common sequence of lines between the two texts, then marks everything outside that sequence as added or removed. This is the same idea used by tools like git diff." },
      { question: "Is there a size limit?", answer: "Because the comparison runs in your browser, very large inputs can be slow. Texts of up to about 3,000 lines per side compare comfortably." },
      { question: "Is my text uploaded or stored?", answer: "No. The comparison runs entirely in your browser, so your text never leaves your device." },
    ],
    relatedSlugs: ["json-formatter", "xml-formatter", "sql-formatter", "word-counter", "json-to-csv-converter"],
  },
  {
    slug: "html-viewer",
    keyword: "html viewer",
    title: "HTML Viewer",
    description:
      "View HTML online: paste your HTML, CSS and markup and see a live rendered preview side by side. Free HTML viewer that runs in your browser in a sandboxed frame.",
    metaTitle: "HTML Viewer \u2014 Free Online HTML Preview & Renderer",
    metaDescription:
      "Free online HTML viewer. Paste HTML and CSS and see a live rendered preview instantly. Sandboxed, private, no signup. Runs in your browser.",
    faq: [
      { question: "What is an HTML viewer?", answer: "An HTML viewer renders HTML code as a web page so you can see how it looks without saving a file or opening a browser dev tool. Paste your markup and the preview appears next to it." },
      { question: "How do I view an HTML file online?", answer: "Open the file in a text editor, copy its contents, and paste them into the HTML code box. The rendered page shows in the preview panel straight away." },
      { question: "Does it support CSS?", answer: "Yes. Inline styles and style tags in your HTML are applied in the preview, so you can test layouts, colours and fonts." },
      { question: "Does JavaScript run in the preview?", answer: "No. The preview is sandboxed and scripts are disabled for your safety, so only HTML and CSS are rendered." },
      { question: "Can I load external images and stylesheets?", answer: "Images and stylesheets referenced by full https URLs generally load. Relative paths to files on your computer will not, because the viewer has no access to your file system." },
      { question: "Is my HTML uploaded or stored?", answer: "No. Rendering happens entirely in your browser, so your code never leaves your device." },
      { question: "Why does my page look different in another browser?", answer: "Browsers can differ slightly in default styles and newer CSS features. This viewer uses your own browser's rendering engine, so it matches what you would see opening the page there." },
    ],
    relatedSlugs: ["diff-checker", "xml-formatter", "json-formatter", "sql-formatter", "word-counter"],
  },
  {
    slug: "ip-subnet-calculator",
    keyword: "ip subnet calculator",
    title: "IP Subnet Calculator",
    description:
      "Calculate IPv4 subnets online: enter an IP address and CIDR prefix or subnet mask to get the network address, broadcast address, usable host range, wildcard mask and host count.",
    metaTitle: "IP Subnet Calculator \u2014 Free IPv4 CIDR & Subnet Mask Tool",
    metaDescription:
      "Free IP subnet calculator. Enter an IPv4 address and CIDR or mask to get network, broadcast, usable host range, wildcard mask and host count instantly.",
    faq: [
      { question: "What is an IP subnet calculator?", answer: "An IP subnet calculator takes an IPv4 address and a prefix length or subnet mask and works out the network address, broadcast address, usable host range and number of hosts for that subnet." },
      { question: "How do I calculate a subnet?", answer: "Enter the IP address, then a CIDR prefix such as /24 or a subnet mask such as 255.255.255.0. The calculator applies the mask to the address with a bitwise AND to find the network address and fills in the rest." },
      { question: "What does /24 mean?", answer: "/24 is CIDR notation for a subnet mask with 24 leading one-bits, which is 255.255.255.0. It leaves 8 host bits, giving 256 addresses and 254 usable hosts." },
      { question: "How many usable hosts are in a subnet?", answer: "Usable hosts equal 2 to the power of the host bits, minus 2 for the network and broadcast addresses. A /30 has 2 usable hosts, a /24 has 254 and a /16 has 65,534. /31 point-to-point links use both addresses and /32 is a single host." },
      { question: "What is a wildcard mask?", answer: "A wildcard mask is the inverse of the subnet mask. For 255.255.255.0 the wildcard mask is 0.0.0.255. It is commonly used in router access lists and OSPF network statements." },
      { question: "What is the difference between the network and broadcast address?", answer: "The network address is the first address in a subnet and identifies the subnet itself. The broadcast address is the last address and is used to reach every host in the subnet. Neither is assigned to a normal host." },
      { question: "Does this support IPv6?", answer: "No. This calculator handles IPv4 only. IPv6 subnetting uses 128-bit addresses and prefix lengths and works differently." },
      { question: "Is my data sent to a server?", answer: "No. All calculations run in your browser, so the addresses you enter never leave your device." },
    ],
    relatedSlugs: ["diff-checker", "html-viewer", "percentage-calculator", "json-formatter", "word-counter"],
  },
  {
    slug: "standard-deviation-calculator",
    keyword: "standard deviation calculator",
    title: "Standard Deviation Calculator",
    description:
      "Paste a list of numbers to calculate standard deviation (population or sample), variance, mean, count, sum, min, max and range, with step-by-step working.",
    metaTitle: "Standard Deviation Calculator \u2014 Sample & Population, with Steps",
    metaDescription:
      "Free standard deviation calculator. Paste your numbers to get sample or population SD, variance, mean, count, sum, min/max and step-by-step working.",
    faq: [
      { question: "What is standard deviation?", answer: "Standard deviation measures how spread out numbers are around their mean. A low value means the data points sit close to the mean; a high value means they are more spread out." },
      { question: "What is the difference between population and sample standard deviation?", answer: "Population standard deviation divides the sum of squared differences by N and is used when your data is the entire group. Sample standard deviation divides by n - 1 (Bessel's correction) and is used when your data is a sample drawn from a larger group." },
      { question: "How do you calculate standard deviation?", answer: "Find the mean, subtract it from each value and square the result, add up the squares, divide by N (population) or n - 1 (sample) to get the variance, then take the square root." },
      { question: "What is variance?", answer: "Variance is the average of the squared differences from the mean. Standard deviation is the square root of variance, which puts the spread back into the same units as your data." },
      { question: "Which one should I use, sample or population?", answer: "Use sample if your numbers are only part of a bigger group, which is the usual case in surveys and experiments. Use population only when you have every value in the group." },
      { question: "How do I enter my numbers?", answer: "Paste or type numbers separated by commas, spaces, semicolons or new lines. The results update as you type." },
      { question: "Can standard deviation be negative?", answer: "No. It is a square root of a sum of squares, so it is always zero or positive. It is zero only when every value is identical." },
      { question: "Is my data sent to a server?", answer: "No. All calculations run in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["percentage-calculator", "margin-calculator", "gpa-calculator", "word-counter", "markup-calculator"],
  },
  {
    slug: "tip-calculator",
    keyword: "tip calculator",
    title: "Tip Calculator",
    description:
      "Calculate the tip and total for any bill, pick a tip percentage, and split it between any number of people. Optional round-up to the next dollar.",
    metaTitle: "Tip Calculator \u2014 Tip, Total & Split the Bill",
    metaDescription:
      "Free tip calculator. Enter the bill, choose 10%, 15%, 18%, 20% or a custom tip, and split the total between friends. Instant, private, no sign-up.",
    faq: [
      { question: "How do I calculate a tip?", answer: "Multiply the bill by the tip percentage as a decimal. For an 18% tip on $85, 85 x 0.18 = $15.30, so the total is $100.30." },
      { question: "How much should I tip at a restaurant?", answer: "In the US, 15% to 20% of the pre-tax bill is typical for table service, with 18% to 20% common for good service. Check local customs elsewhere." },
      { question: "How do I split a bill with a tip?", answer: "Enter the number of people. The calculator adds the tip to the bill and divides the total evenly, showing the total and the tip per person." },
      { question: "Should I tip on the pre-tax or post-tax amount?", answer: "Many people tip on the pre-tax subtotal. Tipping on the post-tax total is also acceptable and slightly more generous." },
      { question: "What is a quick way to work out 15% or 20%?", answer: "Move the decimal one place left to get 10%. Add half of that for 15%, or double it for 20%." },
      { question: "What does rounding up do?", answer: "It rounds the total up to the next whole dollar and adjusts the tip to match, which makes paying in cash easier." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so the amounts you enter never leave your device." },
    ],
    relatedSlugs: ["percentage-calculator", "margin-calculator", "markup-calculator", "standard-deviation-calculator", "gpa-calculator", "ratio-calculator"],
  },
  {
    slug: "binary-translator",
    keyword: "binary translator",
    title: "Binary Translator",
    description:
      "Translate text to binary and binary back to text instantly. Supports full UTF-8, spaces between bytes, and one-click copy.",
    metaTitle: "Binary Translator \u2014 Text to Binary & Binary to Text",
    metaDescription:
      "Free binary translator. Convert text to binary code or decode binary to readable text in your browser. UTF-8 support, instant and private.",
    faq: [
      { question: "How do I translate text to binary?", answer: "Type your text in Text to binary mode. Each character is converted to its UTF-8 byte value and shown as 8 binary digits. For example, 'A' is 65, which is 01000001." },
      { question: "How do I translate binary to text?", answer: "Switch to Binary to text mode and paste groups of 8 bits, with or without spaces. The tool converts each byte back to a character." },
      { question: "Why does binary use 8 bits per character?", answer: "A byte is 8 bits and can store 256 values. Standard ASCII characters fit in one byte, while other UTF-8 characters use two to four bytes." },
      { question: "What does 01001000 01100101 01101100 01101100 01101111 say?", answer: "It spells 'Hello': 01001000 is H, 01100101 is e, 01101100 is l (twice) and 01101111 is o." },
      { question: "Does it support emoji and non-English letters?", answer: "Yes. The translator uses UTF-8, so accented letters, other scripts and emoji are encoded as multiple bytes and decoded back correctly." },
      { question: "Why do I get an error when decoding binary?", answer: "The binary must contain only 0 and 1, its length must be a multiple of 8, and the bytes must form valid UTF-8 text." },
      { question: "Is my data sent to a server?", answer: "No. Everything runs in your browser, so your text never leaves your device." },
    ],
    relatedSlugs: ["morse-code-translator", "diff-checker", "html-viewer", "sql-formatter", "word-counter", "json-formatter"],
  },
  {
    slug: "ratio-calculator",
    keyword: "ratio calculator",
    title: "Ratio Calculator",
    description:
      "Simplify ratios to their lowest terms or solve for a missing value in A : B = C : D. Handles decimals and three-part ratios.",
    metaTitle: "Ratio Calculator \u2014 Simplify Ratios & Solve A:B = C:D",
    metaDescription:
      "Free ratio calculator. Simplify any ratio, solve for the missing value in A:B = C:D, and see the decimal and percentage. Instant, private, no sign-up.",
    faq: [
      { question: "How do I simplify a ratio?", answer: "Divide every part of the ratio by their greatest common divisor (GCD). For 12:18 the GCD is 6, so the simplified ratio is 2:3." },
      { question: "How do I solve a ratio for a missing value?", answer: "Use cross-multiplication. For A:B = C:D, D = (B x C) / A. For 3:4 = 15:D, D = (4 x 15) / 3 = 20." },
      { question: "Can the ratio calculator handle decimals?", answer: "Yes. Decimals are scaled to whole numbers first, so 1.5:2 becomes 3:4 after simplifying." },
      { question: "Can I use a three-part ratio?", answer: "Yes. Fill in the optional C box and all three values are divided by their common GCD, for example 6:9:15 simplifies to 2:3:5." },
      { question: "What is the difference between a ratio and a fraction?", answer: "A ratio compares parts to each other (2:3), while a fraction compares a part to the whole (2/5). The calculator also shows the first part as a percentage of the total for two-part ratios." },
      { question: "How do I scale a recipe or map with a ratio?", answer: "Choose Solve A:B = C:D, enter the original ratio in A and B, then enter the new amount in C to get the scaled amount in D." },
      { question: "Can a ratio contain zero?", answer: "A part can be 0 (for example 0:5), but at least one value must be above 0, and the divisor in a proportion cannot be 0." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["percentage-calculator", "fd-calculator", "margin-calculator", "tip-calculator", "standard-deviation-calculator"],
  },
  {
    slug: "lcm-calculator",
    keyword: "lcm calculator",
    title: "LCM Calculator",
    description:
      "Find the least common multiple of two or more numbers instantly, with the greatest common factor and prime factorization shown for each number.",
    metaTitle: "LCM Calculator \u2014 Least Common Multiple of 2+ Numbers",
    metaDescription:
      "Free LCM calculator. Find the least common multiple of two or more numbers, plus the GCF and prime factorization. Instant, private, no sign-up.",
    faq: [
      { question: "What is the least common multiple (LCM)?", answer: "The LCM of a set of numbers is the smallest positive number that every one of them divides into evenly. The LCM of 4 and 6 is 12." },
      { question: "How do I find the LCM of two numbers?", answer: "Divide the product of the numbers by their greatest common factor. For 12 and 18 the GCF is 6, so LCM = (12 x 18) / 6 = 36." },
      { question: "How do I find the LCM using prime factorization?", answer: "Write each number as a product of primes, then multiply each prime raised to the highest power it has in any number. For 12 = 2^2 x 3 and 18 = 2 x 3^2 the LCM is 2^2 x 3^2 = 36." },
      { question: "Can I find the LCM of more than two numbers?", answer: "Yes. Enter as many as 20 numbers. The calculator finds the LCM of the first two, then the LCM of that result with the next number, and so on. For 4, 6 and 10 the LCM is 60." },
      { question: "What is the LCM used for?", answer: "The most common use is finding a common denominator to add or subtract fractions. It also helps with repeating schedules, such as when two events with different cycles next coincide." },
      { question: "What is the difference between LCM and GCF?", answer: "The LCM is the smallest number all inputs divide into, so it is at least as large as the biggest input. The GCF is the largest number that divides into all inputs, so it is no larger than the smallest input." },
      { question: "What is the LCM of two prime numbers?", answer: "Their product, because they share no common factors. The LCM of 7 and 11 is 77." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["gcf-calculator", "ratio-calculator", "percentage-calculator", "standard-deviation-calculator", "gpa-calculator"],
  },
  {
    slug: "gcf-calculator",
    keyword: "gcf calculator",
    title: "GCF Calculator",
    description:
      "Find the greatest common factor of two or more numbers instantly, with Euclidean algorithm steps, all common factors, the LCM and a simplified fraction.",
    metaTitle: "GCF Calculator \u2014 Greatest Common Factor of 2+ Numbers",
    metaDescription:
      "Free GCF calculator. Find the greatest common factor (GCD) of two or more numbers with steps, common factors and LCM. Instant, private, no sign-up.",
    faq: [
      { question: "What is the greatest common factor (GCF)?", answer: "The GCF of a set of numbers is the largest whole number that divides into all of them with no remainder. The GCF of 12 and 18 is 6." },
      { question: "Is the GCF the same as the GCD or HCF?", answer: "Yes. Greatest common factor (GCF), greatest common divisor (GCD) and highest common factor (HCF) are three names for the same value." },
      { question: "How do I find the GCF of two numbers?", answer: "Use the Euclidean algorithm: divide the larger number by the smaller, then repeat with the smaller number and the remainder until the remainder is 0. For 48 and 18: 48 = 2 x 18 + 12, 18 = 1 x 12 + 6, 12 = 2 x 6 + 0, so the GCF is 6." },
      { question: "How do I find the GCF using prime factorization?", answer: "Write each number as a product of primes and multiply the primes they share, using the lowest power of each. For 24 = 2^3 x 3, 36 = 2^2 x 3^2 and 60 = 2^2 x 3 x 5 the GCF is 2^2 x 3 = 12." },
      { question: "Can I find the GCF of more than two numbers?", answer: "Yes. Enter as many as 20 numbers. The calculator finds the GCF of the first two, then the GCF of that result with the next number, and so on. For 24, 36 and 60 the GCF is 12." },
      { question: "How do I use the GCF to simplify a fraction?", answer: "Divide the numerator and denominator by their GCF. For 42/56 the GCF is 14, so the fraction simplifies to 3/4." },
      { question: "What if the GCF is 1?", answer: "Then the numbers are coprime, meaning they share no factor other than 1. The GCF of 17 and 31 is 1, and a fraction such as 17/31 is already in lowest terms." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["lcm-calculator", "ratio-calculator", "percentage-calculator", "standard-deviation-calculator", "gpa-calculator"],
  },
  {
    slug: "proportion-calculator",
    keyword: "proportion calculator",
    title: "Proportion Calculator",
    description:
      "Solve a proportion A / B = C / D for the missing value. Enter any three numbers and get the answer with cross-multiplication steps and a check.",
    metaTitle: "Proportion Calculator \u2014 Solve A/B = C/D for x",
    metaDescription:
      "Free proportion calculator. Solve for the missing value in A/B = C/D with cross-multiplication steps and a check. Instant, private, no sign-up.",
    faq: [
      { question: "What is a proportion?", answer: "A proportion is an equation stating that two ratios or fractions are equal, for example 3/4 = 15/20." },
      { question: "How do I solve a proportion?", answer: "Cross-multiply and divide. For A/B = C/x, x = (B x C) / A. For 3/4 = 15/x, x = (4 x 15) / 3 = 20." },
      { question: "How do I use this proportion calculator?", answer: "Type any three of the four values A, B, C and D and leave one box empty. The calculator solves the empty one and shows the formula it used." },
      { question: "What is cross-multiplication?", answer: "It means multiplying the numerator of each fraction by the denominator of the other. In A/B = C/D the cross-products A x D and B x C must be equal." },
      { question: "Can I use decimals?", answer: "Yes. For 1.5/2 = x/10 the answer is rearranged as x = (1.5 x 10) / 2 = 7.5." },
      { question: "How do I scale a recipe with a proportion?", answer: "If 250 g of flour serves 4 people, set 250/4 = x/10 to find the flour for 10 people: x = (250 x 10) / 4 = 625 g." },
      { question: "What is the difference between a ratio and a proportion?", answer: "A ratio compares two quantities, such as 3:4. A proportion states that two ratios are equal. Use the Ratio Calculator to simplify a single ratio." },
      { question: "Why does the calculator say a value cannot be 0?", answer: "The value you divide by cannot be zero, because division by zero is undefined. For example, A cannot be 0 when solving for D." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["ratio-calculator", "percentage-calculator", "gcf-calculator", "lcm-calculator", "slope-calculator"],
  },
  {
    slug: "mean-median-mode-calculator",
    keyword: "mean median mode calculator",
    title: "Mean, Median, Mode Calculator",
    description:
      "Find the mean, median, mode and range of any list of numbers. Paste your data and get the sorted list, sum and count instantly.",
    metaTitle: "Mean Median Mode Calculator \u2014 Free Online Tool",
    metaDescription:
      "Free mean, median, mode and range calculator. Paste a list of numbers and get every result with the sorted data. Instant, private, no sign-up.",
    faq: [
      { question: "What are the mean, median and mode?", answer: "They are three measures of the centre of a data set. The mean is the average, the median is the middle value when sorted, and the mode is the most frequent value." },
      { question: "How do I calculate the mean?", answer: "Add all the numbers and divide by how many there are. For 4, 8, 6, 5, 3, 8, 9 the sum is 43 and the count is 7, so the mean is 43 / 7 = 6.14." },
      { question: "How do I find the median?", answer: "Sort the numbers. With an odd count, the median is the middle value. With an even count, it is the average of the two middle values. For 2, 4, 4, 6, 10, 12 the median is (4 + 6) / 2 = 5." },
      { question: "How do I find the mode?", answer: "Count how often each value appears. The mode is the value that appears most. In 4, 8, 6, 5, 3, 8, 9 the mode is 8 because it appears twice." },
      { question: "Can a data set have more than one mode?", answer: "Yes. In 1, 2, 2, 3, 3, 4 both 2 and 3 appear twice, so the set is bimodal. If every value appears once, there is no mode." },
      { question: "What is the range?", answer: "The range is the largest value minus the smallest value. For 3, 4, 5, 6, 8, 8, 9 the range is 9 - 3 = 6." },
      { question: "When should I use the median instead of the mean?", answer: "Use the median when the data has extreme outliers, such as incomes or house prices, because the median is not pulled by a few very large or small values." },
      { question: "How do I enter the numbers?", answer: "Type or paste them separated by commas, spaces or new lines. Decimals and negative numbers are supported." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["standard-deviation-calculator", "percentage-calculator", "ratio-calculator", "gpa-calculator", "proportion-calculator"],
  },
  {
    slug: "markdown-to-html",
    keyword: "markdown to html",
    title: "Markdown to HTML Converter",
    description:
      "Convert Markdown to clean HTML instantly. Paste your Markdown, see the HTML and a live preview, and copy the result with one click.",
    metaTitle: "Markdown to HTML Converter \u2014 Free Online Tool",
    metaDescription:
      "Free Markdown to HTML converter. Paste Markdown and get clean HTML with a live preview. Runs in your browser, private, no sign-up.",
    faq: [
      { question: "How do I convert Markdown to HTML?", answer: "Paste your Markdown into the left box. The HTML appears on the right immediately. Click Copy HTML to copy it." },
      { question: "Which Markdown syntax is supported?", answer: "Headings (# to ######), bold, italic, inline code, fenced code blocks, links, images, bullet and numbered lists, blockquotes and horizontal rules." },
      { question: "How is a heading converted?", answer: "A line starting with # becomes an h1, ## becomes an h2, and so on. For example, '# Hello World' becomes <h1>Hello World</h1>." },
      { question: "How are bold and italic converted?", answer: "Text wrapped in double asterisks becomes <strong>, and text wrapped in single asterisks becomes <em>. So **bold** becomes <strong>bold</strong>." },
      { question: "How do I make a link?", answer: "Write [text](url). For example [Example](https://example.com) becomes <a href=\"https://example.com\">Example</a>." },
      { question: "What happens to raw HTML in my Markdown?", answer: "It is escaped, so tags such as <script> are shown as text instead of running. This keeps the output safe to preview and paste." },
      { question: "Does it support tables or footnotes?", answer: "Not yet. This converter covers the common core of Markdown. For tables, write the HTML table by hand or use a full CommonMark tool." },
      { question: "Is my text uploaded anywhere?", answer: "No. The conversion happens in your browser, so your Markdown never leaves your device." },
    ],
    relatedSlugs: ["html-viewer", "diff-checker", "xml-formatter", "json-formatter", "sql-formatter"],
  },
  {
    slug: "slope-calculator",
    keyword: "slope calculator",
    title: "Slope Calculator",
    description:
      "Find the slope of a line through two points. Get the slope as a decimal and fraction, the equation y = mx + b, the angle, grade, distance and midpoint.",
    metaTitle: "Slope Calculator \u2014 Find Slope from Two Points",
    metaDescription:
      "Free slope calculator. Enter two points to get the slope (rise over run), y = mx + b equation, angle, grade, distance and midpoint. Instant, no sign-up.",
    faq: [
      { question: "What is slope?", answer: "Slope measures how steep a line is. It is the change in y divided by the change in x between two points on the line, often called rise over run." },
      { question: "How do I find the slope from two points?", answer: "Use m = (y2 - y1) / (x2 - x1). For the points (1, 2) and (4, 8), m = (8 - 2) / (4 - 1) = 6 / 3 = 2." },
      { question: "How do I use this slope calculator?", answer: "Type the coordinates x1, y1, x2 and y2 of two points. The slope, equation, angle, grade, distance and midpoint update as you type." },
      { question: "What does a negative slope mean?", answer: "The line falls from left to right. For (-2, 5) and (6, 1), m = (1 - 5) / (6 - (-2)) = -4 / 8 = -0.5." },
      { question: "What is the slope of a vertical line?", answer: "It is undefined, because the run (x2 - x1) is 0 and division by zero is undefined. The line's equation is x = a constant, such as x = 3." },
      { question: "What is the slope of a horizontal line?", answer: "It is 0, because the rise (y2 - y1) is 0. The equation is y = a constant." },
      { question: "How do I get the equation y = mx + b?", answer: "Find m first, then the y-intercept b = y1 - m x x1. For (-2, 5) with m = -0.5, b = 5 - (-0.5 x -2) = 5 - 1 = 4, so y = -0.5x + 4." },
      { question: "How do I convert slope to an angle or grade?", answer: "The angle is arctan(m) in degrees and the grade is m x 100%. A slope of 0.05 is a 5% grade and an angle of about 2.86 degrees." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["proportion-calculator", "ratio-calculator", "percentage-calculator", "gcf-calculator", "mean-median-mode-calculator"],
  },
  {
    slug: "pythagorean-theorem-calculator",
    keyword: "pythagorean theorem calculator",
    title: "Pythagorean Theorem Calculator",
    description:
      "Find the missing side of a right triangle with a² + b² = c². Solve for the hypotenuse or either leg and get the angles, area, perimeter and step-by-step working.",
    metaTitle: "Pythagorean Theorem Calculator \u2014 Find Any Side of a Right Triangle",
    metaDescription:
      "Free Pythagorean theorem calculator. Enter two sides to find the hypotenuse or a missing leg with a\u00b2 + b\u00b2 = c\u00b2, plus angles, area, perimeter and steps.",
    faq: [
      { question: "What is the Pythagorean theorem?", answer: "In any right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a\u00b2 + b\u00b2 = c\u00b2. The hypotenuse c is the longest side, opposite the right angle." },
      { question: "How do I find the hypotenuse?", answer: "Square both legs, add them and take the square root: c = \u221a(a\u00b2 + b\u00b2). For legs 3 and 4, c = \u221a(9 + 16) = \u221a25 = 5." },
      { question: "How do I find a missing leg?", answer: "Subtract the square of the known leg from the square of the hypotenuse, then take the square root: b = \u221a(c\u00b2 \u2212 a\u00b2). For a = 5 and c = 13, b = \u221a(169 \u2212 25) = \u221a144 = 12." },
      { question: "How do I use this Pythagorean theorem calculator?", answer: "Pick the side you want to find (hypotenuse c, side a or side b), then type the other two sides. The answer, angles, area, perimeter and working update as you type." },
      { question: "Why does it say the hypotenuse must be longer?", answer: "The hypotenuse is always the longest side of a right triangle. If c is not larger than the known leg, c\u00b2 \u2212 a\u00b2 would be zero or negative, so no right triangle exists." },
      { question: "Does the theorem work for any triangle?", answer: "No. a\u00b2 + b\u00b2 = c\u00b2 only holds for right triangles (one 90\u00b0 angle). For other triangles use the law of cosines, c\u00b2 = a\u00b2 + b\u00b2 \u2212 2ab cos C." },
      { question: "What is a Pythagorean triple?", answer: "A set of three whole numbers that satisfy a\u00b2 + b\u00b2 = c\u00b2, such as 3-4-5, 5-12-13, 8-15-17 and 7-24-25. Multiples like 6-8-10 also work." },
      { question: "How are the angles calculated?", answer: "Angle A = arctan(a \u00f7 b) and angle B = arctan(b \u00f7 a), shown in degrees. Together they always add up to 90\u00b0. For a 3-4-5 triangle they are about 36.8699\u00b0 and 53.1301\u00b0." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your numbers never leave your device." },
    ],
    relatedSlugs: ["slope-calculator", "ratio-calculator", "proportion-calculator", "acres-to-square-feet", "cm-to-inches"],
  },
  {
    slug: "square-footage-calculator",
    keyword: "square footage calculator",
    title: "Square Footage Calculator",
    description:
      "Work out the square footage of a room, floor, lot or any area. Add rectangles, circles and triangles in feet, inches, yards or meters, include waste, and estimate the cost.",
    metaTitle: "Square Footage Calculator \u2014 Area in Sq Ft, m\u00b2 & Cost",
    metaDescription:
      "Free square footage calculator. Enter length and width in feet, inches or meters to get square feet, square meters and square yards, add rooms, waste and cost.",
    faq: [
      { question: "How do I calculate square footage?", answer: "Multiply the length by the width, with both measured in feet. A room 12 ft long and 15 ft wide is 12 \u00d7 15 = 180 square feet." },
      { question: "How do I calculate square footage with feet and inches?", answer: "Turn the inches into a decimal of a foot by dividing by 12, then multiply. 10 ft 6 in is 10.5 ft and 12 ft 3 in is 12.25 ft, so the area is 10.5 \u00d7 12.25 = 128.625 sq ft. Choose the Feet + inches unit and the calculator does this for you." },
      { question: "How do I find the square footage of an L-shaped room?", answer: "Split it into rectangles, work out each one and add them. A 20 \u00d7 12 ft section plus a 10 \u00d7 8 ft section is 240 + 80 = 320 sq ft. Use Add another area to enter each part." },
      { question: "How do I calculate the area of a circle or triangle in square feet?", answer: "A circle is \u03c0 \u00d7 (diameter \u00f7 2)\u00b2, so a 10 ft circle is about 78.54 sq ft. A triangle is base \u00d7 height \u00f7 2, so a 12 ft base with a 9 ft height is 54 sq ft." },
      { question: "How do I convert square meters to square feet?", answer: "Divide square meters by 0.09290304, or multiply by about 10.7639. A 4 m \u00d7 5 m room is 20 m\u00b2, which is about 215.28 sq ft." },
      { question: "How much extra flooring or tile should I buy?", answer: "Most installers add 5\u201310% for cuts and mistakes on simple layouts and 10\u201315% for diagonal or patterned layouts. Enter the percentage in the waste field and the calculator adds it to the total." },
      { question: "How many square feet are in a square yard or an acre?", answer: "One square yard is 9 sq ft (3 ft \u00d7 3 ft) and one acre is 43,560 sq ft. Carpet is often priced per square yard, so divide square feet by 9 to compare." },
      { question: "How is the cost estimate worked out?", answer: "The total square footage, including any waste percentage, is multiplied by your price per square foot. 180 sq ft plus 10% waste is 198 sq ft, and at $4.50 per sq ft that is $891.00." },
      { question: "Is my data sent to a server?", answer: "No. Everything is calculated in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["acres-to-square-feet", "cm-to-inches", "pythagorean-theorem-calculator", "percentage-calculator", "km-to-miles"],
  },
  {
    slug: "roofing-calculator",
    keyword: "roofing calculator",
    title: "Roofing Calculator",
    description:
      "Estimate how much roofing you need. Enter the building size and roof pitch to get the roof area in square feet, roofing squares, shingle bundles with waste, and a cost estimate.",
    metaTitle: "Roofing Calculator \u2014 Roof Area, Squares, Bundles & Cost",
    metaDescription:
      "Free roofing calculator. Enter length, width, overhang and pitch to get roof square footage, roofing squares, shingle bundles with waste and an estimated cost.",
    faq: [
      { question: "How do I calculate the square footage of a roof?", answer: "Measure the footprint of the roof, including the eave overhangs, and multiply it by the pitch factor \u221a(1 + (rise \u00f7 12)\u00b2). A 40 \u00d7 30 ft footprint is 1,200 sq ft; at a 6/12 pitch the factor is about 1.118034, so the roof surface is about 1,341.64 sq ft." },
      { question: "What is a roofing square?", answer: "A roofing square is 100 square feet of roof surface. Shingles, underlayment and labor are often priced per square, so a 1,341.64 sq ft roof is about 13.42 squares before waste." },
      { question: "How many bundles of shingles are in a square?", answer: "Most standard 3-tab and architectural asphalt shingles come three bundles to the square, so each bundle covers about 33.3 sq ft. Some heavier designer shingles need four or five bundles per square, so check the wrapper and change the Bundles per square field." },
      { question: "How much waste should I add for roofing?", answer: "About 10% is typical for a simple gable roof and 15% or more for hip roofs, valleys, dormers and other cut-heavy designs. The waste is added to the roof area before squares and bundles are worked out." },
      { question: "What is a pitch factor?", answer: "It is the ratio between the sloped roof surface and the flat area it covers: \u221a(1 + (rise \u00f7 12)\u00b2). Common values are 1.054093 for 4/12, 1.118034 for 6/12, 1.201850 for 8/12 and 1.414214 for 12/12." },
      { question: "How do I find my roof pitch?", answer: "Hold a level horizontally against the roof or a rafter, measure 12 inches along it, then measure straight up to the roof surface. That vertical distance in inches is the rise, so 6 inches means a 6/12 pitch, which is about 26.57\u00b0." },
      { question: "Does a hip roof have more area than a gable roof?", answer: "Not if every plane has the same pitch. For a roof where all slopes share one pitch, the surface area is always the footprint times the pitch factor, whatever the shape. Hip roofs do create more cutting waste, so use a higher waste percentage." },
      { question: "How is the cost estimate worked out?", answer: "The number of squares, including waste, is multiplied by your price per square. For example, 14.7580 squares at $450 per square is about $6,641.12. Use a materials-only price or an installed price, depending on what you want to estimate." },
      { question: "Is my data sent to a server?", answer: "No. Every calculation runs in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["square-footage-calculator", "slope-calculator", "pythagorean-theorem-calculator", "acres-to-square-feet", "percentage-calculator"],
  },
  {
    slug: "gravel-calculator",
    keyword: "gravel calculator",
    title: "Gravel Calculator",
    description:
      "Work out how much gravel you need. Enter the length, width (or diameter) and depth to get cubic yards, cubic feet and tons of gravel, with extra for compaction and an optional cost estimate.",
    metaTitle: "Gravel Calculator \u2014 Cubic Yards, Tons & Cost",
    metaDescription:
      "Free gravel calculator. Enter length, width and depth in inches to get cubic yards, cubic feet and tons of gravel for a driveway, path or patio, plus cost.",
    faq: [
      { question: "How do I calculate how much gravel I need?", answer: "Multiply length \u00d7 width in feet by the depth in feet (inches \u00f7 12) to get cubic feet, then divide by 27 for cubic yards. A 20 \u00d7 10 ft area 4 in deep is 200 \u00d7 (4 \u00f7 12) \u2248 66.67 cu ft, or about 2.47 cubic yards." },
      { question: "How much does a cubic yard of gravel weigh?", answer: "Most gravel weighs about 1.4 tons (2,800 lb) per cubic yard, and typical figures range from roughly 1.3 to 1.5 tons depending on the stone, size and moisture. Ask your supplier for their figure and type it in the density field." },
      { question: "How do I convert cubic yards of gravel to tons?", answer: "Multiply cubic yards by the density in tons per cubic yard. At 1.4 tons per yard, 2.716 cubic yards is 2.716 \u00d7 1.4 \u2248 3.80 tons. To go the other way, divide tons by the density." },
      { question: "How much area does a cubic yard of gravel cover?", answer: "A cubic yard is 324 square feet at 1 inch deep, so divide 324 by the depth in inches: about 162 sq ft at 2 in, 108 sq ft at 3 in, 81 sq ft at 4 in and 54 sq ft at 6 in." },
      { question: "How deep should gravel be?", answer: "As a rough guide, garden paths and decorative beds use about 2\u20133 in, patios and walkways about 3\u20134 in, and driveways about 4\u20136 in of surface gravel, often over a compacted base layer. Follow local practice and your supplier's advice for heavy loads." },
      { question: "Why add extra gravel for compaction and waste?", answer: "Loose gravel settles when it is raked and compacted, the ground is rarely perfectly level, and some is lost at the edges. Adding about 5\u201310% helps avoid running short; the calculator adds it before working out tons and cost." },
      { question: "How many bags of gravel equal a cubic yard?", answer: "A cubic yard is 27 cubic feet, so it takes 54 bags of 0.5 cu ft or 27 bags of 1 cu ft. For larger jobs bulk gravel by the ton or yard is usually far cheaper than bags." },
      { question: "How do I calculate gravel for a round area?", answer: "Choose Circle and enter the diameter. The area is \u03c0 \u00d7 (diameter \u00f7 2)\u00b2, so a 12 ft circle is about 113.10 sq ft; at 3 in deep that is about 28.27 cu ft, or 1.05 cubic yards before extra." },
      { question: "Is my data sent to a server?", answer: "No. Every calculation runs in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["asphalt-calculator", "cubic-yard-calculator", "roofing-calculator", "square-footage-calculator", "acres-to-square-feet", "slope-calculator", "percentage-calculator"],
  },
  {
    slug: "cubic-feet-calculator",
    keyword: "cubic feet calculator",
    title: "Cubic Feet Calculator",
    description:
      "Calculate volume in cubic feet from length, width and height, or from the diameter and height of a cylinder. Use feet, inches, yards, meters or centimeters, and see the result in cubic inches, cubic yards, cubic meters, liters and US gallons.",
    metaTitle: "Cubic Feet Calculator \u2014 Volume of Boxes, Rooms & Cylinders",
    metaDescription:
      "Free cubic feet calculator. Enter length, width and height (ft, in, yd, m or cm) to get volume in cubic feet, cubic yards, cubic meters, liters and gallons.",
    faq: [
      { question: "How do you calculate cubic feet?", answer: "Multiply length \u00d7 width \u00d7 height, with every measurement in feet. A box 10 ft long, 8 ft wide and 6 ft high holds 10 \u00d7 8 \u00d7 6 = 480 cubic feet." },
      { question: "How do I calculate cubic feet from inches?", answer: "Multiply the three measurements in inches to get cubic inches, then divide by 1,728 (12 \u00d7 12 \u00d7 12). A 30 \u00d7 28 \u00d7 66 in refrigerator is 55,440 cubic inches, or 55,440 \u00f7 1,728 \u2248 32.0833 cubic feet." },
      { question: "How many cubic feet are in a cubic yard?", answer: "27, because a cubic yard is 3 ft \u00d7 3 ft \u00d7 3 ft. To convert cubic feet to cubic yards, divide by 27: 480 cubic feet is about 17.7778 cubic yards." },
      { question: "How do I convert cubic feet to cubic meters?", answer: "Multiply by 0.0283168. For example, 480 cubic feet \u00d7 0.0283168 \u2248 13.5921 cubic meters. To go the other way, multiply cubic meters by about 35.3147." },
      { question: "How do I find the cubic feet of a cylinder?", answer: "Use \u03c0 \u00d7 radius\u00b2 \u00d7 height in feet, where the radius is half the diameter. A tank 4 ft across and 3 ft high is \u03c0 \u00d7 2\u00b2 \u00d7 3 \u2248 37.6991 cubic feet." },
      { question: "How many gallons are in a cubic foot?", answer: "About 7.4805 US gallons, since a US gallon is 231 cubic inches and a cubic foot is 1,728 cubic inches. A 37.6991 cubic foot tank holds roughly 282.01 US gallons." },
      { question: "How do I find the cubic feet of a room?", answer: "Multiply the room's length, width and ceiling height. A 12 \u00d7 10 ft room with 8 ft ceilings is 960 cubic feet, which is useful for sizing heating, cooling and air-flow equipment." },
      { question: "Can I enter the measurements in meters or centimeters?", answer: "Yes. Pick the unit and the calculator converts each measurement to feet before multiplying, so a 5 \u00d7 3 \u00d7 2.5 m space comes out as 37.5 cubic meters, about 1,324.30 cubic feet." },
      { question: "Is my data sent to a server?", answer: "No. Every calculation runs in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["cubic-yard-calculator", "gravel-calculator", "square-footage-calculator", "roofing-calculator", "acres-to-square-feet", "percentage-calculator"],
  },
  {
    slug: "cubic-yard-calculator",
    keyword: "cubic yard calculator",
    title: "Cubic Yard Calculator",
    description:
      "Calculate cubic yards of concrete, mulch, soil, gravel or fill for a rectangular, circular or triangular area. Enter length and width in feet and depth in inches, add a waste allowance, and see cubic feet, cubic meters, tons, bags and cost.",
    metaTitle: "Cubic Yard Calculator \u2014 Concrete, Mulch, Soil & Gravel in Yards",
    metaDescription:
      "Free cubic yard calculator. Enter length, width and depth (feet or inches) to find cubic yards of concrete, mulch, soil or gravel, plus tons, bags and cost.",
    faq: [
      { question: "How do you calculate cubic yards?", answer: "Multiply length \u00d7 width \u00d7 depth, with all three in feet, to get cubic feet, then divide by 27. A 20 \u00d7 10 ft area that is 4 inches (0.3333 ft) deep is 66.6667 cubic feet, or 66.6667 \u00f7 27 \u2248 2.4691 cubic yards." },
      { question: "How many cubic feet are in a cubic yard?", answer: "27, because a cubic yard is 3 ft \u00d7 3 ft \u00d7 3 ft. So 270 cubic feet is 270 \u00f7 27 = 10 cubic yards." },
      { question: "How do I calculate cubic yards when the depth is in inches?", answer: "Divide the depth in inches by 12 to get feet first. For a depth of 4 inches, use 4 \u00f7 12 \u2248 0.3333 ft. This calculator lets you set the depth unit separately, so it converts inches for you." },
      { question: "How many square feet does a cubic yard cover?", answer: "324 square feet at 1 inch deep, 162 at 2 inches, 108 at 3 inches, 81 at 4 inches and 54 at 6 inches. The formula is 324 \u00f7 depth in inches." },
      { question: "How do I calculate cubic yards of concrete for a slab?", answer: "Multiply the slab length \u00d7 width \u00d7 thickness in feet and divide by 27, then add 5\u201310% for waste. A 12 \u00d7 10 ft slab 6 inches thick is 60 cubic feet, or about 2.2222 cubic yards; with 5% extra that is about 2.3333 cubic yards." },
      { question: "How do I find the cubic yards of a circular area?", answer: "Find the area with \u03c0 \u00d7 radius\u00b2, multiply by the depth in feet, and divide by 27. A circle 12 ft across and 3 inches deep has an area of about 113.0973 sq ft, a volume of 28.2743 cubic feet, or about 1.0472 cubic yards." },
      { question: "How much does a cubic yard weigh?", answer: "It depends on the material. As rough guides, mulch is about 0.5 tons per cubic yard, topsoil about 1.1, sand about 1.35, gravel about 1.4 and concrete about 2 tons. Enter a density to get the weight in tons and pounds." },
      { question: "How many cubic meters are in a cubic yard?", answer: "About 0.7646 cubic meters, or 764.55 liters. One cubic yard also holds about 201.97 US gallons." },
      { question: "Is my data sent to a server?", answer: "No. Every calculation runs in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["asphalt-calculator", "cubic-feet-calculator", "gravel-calculator", "square-footage-calculator", "roofing-calculator", "acres-to-square-feet"],
  },
  {
    slug: "asphalt-calculator",
    keyword: "asphalt calculator",
    title: "Asphalt Calculator",
    description:
      "Calculate how many tons of asphalt you need for a driveway, parking area, path or round pad. Enter the length, width (or diameter) and compacted thickness to get tons, pounds, cubic yards and square yards, add extra for waste, estimate cost per ton, or find the area a given tonnage covers.",
    metaTitle: "Asphalt Calculator \u2014 Tons of Asphalt for Driveways & Paving",
    metaDescription:
      "Free asphalt calculator. Enter length, width and thickness to find tons of asphalt for a driveway or parking area, plus cubic yards, area covered and cost.",
    faq: [
      { question: "How do I calculate how much asphalt I need?", answer: "Find the volume: length \u00d7 width in feet \u00d7 thickness in feet (inches \u00f7 12). Multiply by the density in pounds per cubic foot (about 145 for compacted hot mix), then divide by 2,000 to get US tons. A 50 \u00d7 12 ft driveway 3 inches thick is 150 cubic feet, which weighs 21,750 lb, or 10.875 tons." },
      { question: "How much does a cubic yard of asphalt weigh?", answer: "Compacted hot-mix asphalt is commonly estimated at about 145 lb per cubic foot, so a cubic yard (27 cubic feet) weighs about 3,915 lb, or roughly 1.96 US tons. Real mixes vary, so check with your supplier." },
      { question: "How many square feet does a ton of asphalt cover?", answer: "At about 145 lb per cubic foot, one ton covers roughly 165.5 sq ft at 1 inch thick, 110.3 sq ft at 1.5 inches, 82.8 sq ft at 2 inches, 66.2 sq ft at 2.5 inches and 55.2 sq ft at 3 inches." },
      { question: "How many tons of asphalt do I need for a driveway?", answer: "A typical 50 \u00d7 12 ft residential driveway paved 3 inches thick needs about 10.875 tons, or about 11.42 tons with 5% extra. A 2-inch overlay on a 60 \u00d7 20 ft area needs about 14.5 tons." },
      { question: "How thick should asphalt be for a driveway?", answer: "Residential driveways are often paved 2 to 3 inches thick over a compacted gravel base, while parking areas that carry trucks are thicker. Use the compacted thickness your contractor or local code specifies." },
      { question: "How do I convert cubic yards of asphalt to tons?", answer: "Multiply cubic yards by the weight of one cubic yard in tons. At 145 lb per cubic foot, one cubic yard is about 1.9575 tons, so 5 cubic yards is about 9.7875 tons." },
      { question: "Should I order extra asphalt?", answer: "Yes. Add about 5\u201310% for uneven bases, edges, hand work and spillage. This calculator lets you set the extra percentage and rounds the order up to the next half ton." },
      { question: "How do I calculate asphalt for a circular area?", answer: "Find the area with \u03c0 \u00d7 radius\u00b2, multiply by the thickness in feet and by the density, then divide by 2,000. A circle 20 ft across paved 2 inches thick has an area of about 314.16 sq ft and needs about 3.796 tons at 145 lb per cubic foot." },
      { question: "Is my data sent to a server?", answer: "No. Every calculation runs in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["gravel-calculator", "cubic-yard-calculator", "square-footage-calculator", "cubic-feet-calculator", "roofing-calculator"],
  },
  {
    slug: "siding-calculator",
    keyword: "siding calculator",
    title: "Siding Calculator",
    description:
      "Work out how much siding you need for a house, garage or shed. Enter the length and height of each wall, add gable ends, subtract windows and doors, and get the siding area in square feet, squares (100 sq ft) and cartons, with a waste allowance and an optional cost estimate.",
    metaTitle: "Siding Calculator — Squares, Square Feet & Cartons of Siding",
    metaDescription:
      "Free siding calculator. Enter wall sizes, gables, windows and doors to find siding in square feet, squares and cartons, with waste allowance and cost.",
    faq: [
      { question: "How do I calculate how much siding I need?", answer: "Multiply the length by the height of each wall and add the results, add the area of any gable ends, then subtract windows and doors. Add 10% for waste and divide by 100 to get squares. A house with 1,260 sq ft of walls and 180 sq ft of gables, minus 138 sq ft of openings, has 1,302 sq ft net, which is 1,432.2 sq ft (14.322 squares) with 10% waste." },
      { question: "What is a square of siding?", answer: "A square is 100 square feet of siding. It is the unit suppliers and contractors usually use to price vinyl, fiber cement and wood siding. Divide the siding area in square feet by 100 to get squares." },
      { question: "How do I calculate the area of a gable end?", answer: "A gable is a triangle, so its area is width \u00d7 height \u00f7 2. A gable 30 ft wide and 6 ft high is 30 \u00d7 6 \u00f7 2 = 90 sq ft, and two such gables add 180 sq ft." },
      { question: "Should I subtract windows and doors?", answer: "Yes for large openings such as garage doors and picture windows. Many installers do not subtract small windows because the offcuts around them are often waste, so if you keep small openings in, you can use a lower waste percentage." },
      { question: "How much extra siding should I order for waste?", answer: "About 10% is a common allowance for cuts, overlaps and mistakes. Use 15% or more for houses with many corners, angles or openings, or for diagonal siding." },
      { question: "How many square feet are in a carton of siding?", answer: "A carton of vinyl siding commonly covers 100 sq ft (1 square) or 200 sq ft (2 squares), depending on the profile and maker. Check the label, and enter the coverage to get the number of cartons." },
      { question: "How many squares of siding does a typical house need?", answer: "It depends on the wall area, not the floor area. A single-story 40 \u00d7 30 ft house with 9 ft walls needs about 14.3 squares in the example above, including gables and 10% waste." },
      { question: "Can I enter measurements in meters?", answer: "Yes. Choose feet, inches or meters for the wall, gable and opening measurements; the calculator converts everything to square feet before finding squares." },
      { question: "Is my data sent to a server?", answer: "No. Every calculation runs in your browser, so your measurements never leave your device." },
    ],
    relatedSlugs: ["square-footage-calculator", "roofing-calculator", "asphalt-calculator", "gravel-calculator", "cubic-feet-calculator", "deck-calculator"],
  },

  {
    slug: "mm-to-inches",
    keyword: "mm to inches",
    title: "MM to Inches Converter",
    description:
      "Convert millimeters to inches and inches to millimeters instantly. Enter mm to get decimal inches, feet plus inches, centimeters and the nearest 1/64 inch, or convert inches, including feet and inches, back to millimeters. Every result uses the exact 25.4 mm inch and shows the formula.",
    metaTitle: "MM to Inches Converter — Free Millimeters to Inches Calculator",
    metaDescription:
      "Free mm to inches converter. Convert millimeters to decimal inches, feet and inches, and the nearest 1/64 inch, or convert inches back to millimeters with the exact 25.4 factor.",
    faq: [
      {
        question: "How do I convert mm to inches?",
        answer:
          "Divide the length in millimeters by 25.4. For example, 10 mm ÷ 25.4 = 0.393701 inches, and 100 mm ÷ 25.4 = 3.937008 inches. This converter uses the international definition that 1 inch equals exactly 25.4 millimeters.",
      },
      {
        question: "How many inches is 1 mm?",
        answer:
          "One millimeter is 1 ÷ 25.4 = 0.039370 inches, which is a little under 3/64 inch (3/64 inch is 0.046875 inches).",
      },
      {
        question: "How do I convert inches to mm?",
        answer:
          "Multiply the length in inches by 25.4. One inch is 25.4 mm, 1/2 inch is 12.7 mm, 1/4 inch is 6.35 mm, and 2 inches is 50.8 mm.",
      },
      {
        question: "How many mm is 1 inch?",
        answer:
          "One inch is exactly 25.4 millimeters. That definition has been used internationally since 1959, so the conversion is exact.",
      },
      {
        question: "What is the difference between mm and cm when converting to inches?",
        answer:
          "There are 10 millimeters in 1 centimeter. Divide millimeters by 25.4, but divide centimeters by 2.54. Using 2.54 on a millimeter value makes the result 10 times too large.",
      },
      {
        question: "How do I show millimeters as a fraction of an inch?",
        answer:
          "Convert to decimal inches, multiply by 64, and round to the nearest whole number. Write that number over 64 and reduce it. For 8 mm, 0.314961 × 64 = 20.16, which rounds to 20/64, or 5/16 inch.",
      },
      {
        question: "How do I convert feet and inches to millimeters?",
        answer:
          "Turn the measurement into inches by multiplying feet by 12 and adding the leftover inches, then multiply by 25.4. For 5 ft 6 in: (5 × 12) + 6 = 66 inches, and 66 × 25.4 = 1,676.4 mm.",
      },
      {
        question: "How many millimeters are in a foot?",
        answer:
          "One foot is 12 inches, and 12 × 25.4 = 304.8 mm exactly.",
      },
      {
        question: "Is my data sent to a server?",
        answer:
          "No. Every conversion runs in your browser, so the measurements you enter never leave your device.",
      },
    ],
    relatedSlugs: ["cm-to-inches", "km-to-miles", "acres-to-square-feet", "square-footage-calculator", "pounds-to-ounces"],
  },

  {
    slug: "feet-to-meters",
    keyword: "feet to meters",
    title: "Feet to Meters Converter",
    description:
      "Convert feet to meters and meters to feet instantly. Enter feet to get meters, centimeters, millimeters and yards, enter feet and inches to get meters, or convert meters back to decimal feet and feet plus inches. Every result uses the exact 0.3048 meter foot and shows the formula.",
    metaTitle: "Feet to Meters Converter — Free Feet to Meters Calculator",
    metaDescription:
      "Free feet to meters converter. Convert feet, or feet and inches, to meters, centimeters and millimeters, or convert meters back to decimal feet and feet plus inches with the exact 0.3048 factor.",
    faq: [
      {
        question: "How do I convert feet to meters?",
        answer:
          "Multiply the length in feet by 0.3048. For example, 5 ft × 0.3048 = 1.524 m, and 10 ft × 0.3048 = 3.048 m. This converter uses the international definition that 1 foot equals exactly 0.3048 meters.",
      },
      {
        question: "How many meters is 1 foot?",
        answer:
          "One foot is exactly 0.3048 meters, which is 30.48 centimeters or 304.8 millimeters.",
      },
      {
        question: "How do I convert meters to feet?",
        answer:
          "Divide the length in meters by 0.3048. One meter is 1 ÷ 0.3048 = 3.280840 feet, which is 3 feet 3.3701 inches.",
      },
      {
        question: "How many feet are in a meter?",
        answer:
          "One meter is about 3.280840 feet, or 3 feet 3.3701 inches. The exact relationship is 1 ft = 0.3048 m, so 1 m = 1 ÷ 0.3048 ft.",
      },
      {
        question: "How do I convert feet and inches to meters?",
        answer:
          "Turn the measurement into decimal feet by dividing the inches by 12 and adding that to the feet, then multiply by 0.3048. For 5 ft 6 in: 5 + 6 ÷ 12 = 5.5 ft, and 5.5 × 0.3048 = 1.6764 m.",
      },
      {
        question: "How do I convert feet to centimeters?",
        answer:
          "Multiply feet by 30.48, because 1 foot is 30.48 centimeters. For example, 6 ft × 30.48 = 182.88 cm, which is 1.8288 m.",
      },
      {
        question: "Is a US survey foot the same as this foot?",
        answer:
          "Almost, but not exactly. The international foot used here is exactly 0.3048 m. The older US survey foot is 1200/3937 m, about 0.3048006 m. The difference is about 2 parts per million and matters mainly for surveying, not everyday lengths.",
      },
      {
        question: "How many meters are in a mile?",
        answer:
          "One mile is 5,280 feet, and 5,280 × 0.3048 = 1,609.344 m exactly.",
      },
      {
        question: "Is my data sent to a server?",
        answer:
          "No. Every conversion runs in your browser, so the measurements you enter never leave your device.",
      },
    ],
    relatedSlugs: ["mm-to-inches", "cm-to-inches", "km-to-miles", "acres-to-square-feet", "square-footage-calculator"],
  },
  {
    slug: "grams-to-ounces",
    keyword: "grams to ounces",
    title: "Grams to Ounces Converter",
    description:
      "Convert grams to ounces and ounces to grams instantly. Enter grams to get avoirdupois ounces, the nearest 1/16 and 1/8 ounce, kilograms and pounds, or enter ounces to get grams back. Every result uses the exact 28.349523125 grams per ounce and shows the formula, with reference tables for common gram and ounce values.",
    metaTitle: "Grams to Ounces Converter — Free g to oz Calculator",
    metaDescription:
      "Free grams to ounces converter. Convert g to oz and oz to g with the exact 28.349523125 grams per avoirdupois ounce, plus nearest ounce fractions, kilograms, pounds and quick tables.",
    faq: [
      {
        question: "How do I convert grams to ounces?",
        answer:
          "Divide the weight in grams by 28.349523125. For example, 100 g ÷ 28.349523125 = 3.5274 oz, and 500 g ÷ 28.349523125 = 17.6370 oz. This converter uses the avoirdupois ounce, which is exactly 28.349523125 grams.",
      },
      {
        question: "How many ounces is 1 gram?",
        answer:
          "One gram is about 0.035274 ounces (1 ÷ 28.349523125). It takes about 28.35 grams to make one ounce.",
      },
      {
        question: "How do I convert ounces to grams?",
        answer:
          "Multiply the weight in ounces by 28.349523125. For example, 4 oz × 28.349523125 = 113.3981 g, and 8 oz × 28.349523125 = 226.7962 g.",
      },
      {
        question: "How many grams is 1 ounce?",
        answer:
          "One avoirdupois ounce is exactly 28.349523125 grams, usually rounded to 28.35 g. Sixteen ounces make one pound, which is exactly 453.59237 grams.",
      },
      {
        question: "How many ounces is 100 grams?",
        answer:
          "100 grams is 3.5274 ounces (100 ÷ 28.349523125), which rounds to 3 1/2 oz to the nearest 1/16 ounce.",
      },
      {
        question: "How many ounces is 250 grams?",
        answer:
          "250 grams is 8.8185 ounces (250 ÷ 28.349523125), which rounds to 8 13/16 oz to the nearest 1/16 ounce.",
      },
      {
        question: "What is the difference between an ounce and a troy ounce?",
        answer:
          "The everyday (avoirdupois) ounce used here is exactly 28.349523125 grams. A troy ounce, used for gold, silver and other precious metals, is 31.1034768 grams, about 2.754 grams or 9.71% heavier. One troy ounce equals about 1.0971 avoirdupois ounces. Use avoirdupois ounces for food, recipes and postage.",
      },
      {
        question: "Are fluid ounces the same as ounces of weight?",
        answer:
          "No. Ounces of weight (mass) are what this converter uses. Fluid ounces measure volume, and how many grams a fluid ounce weighs depends on the liquid.",
      },
      {
        question: "Is this grams to ounces converter free and private?",
        answer:
          "Yes. It is free with no signup, and every conversion runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["pounds-to-ounces", "kg-to-lbs", "feet-to-meters", "cm-to-inches", "mm-to-inches"],
  },
  {
    slug: "morse-code-translator",
    keyword: "morse code translator",
    title: "Morse Code Translator",
    description:
      "Translate text to Morse code and Morse code to text instantly. Type a message to get International Morse code with letters separated by spaces and words by slashes, play it as sound at 5 to 40 WPM, or paste dots and dashes to decode them back into text. Includes the full Morse code chart for letters, numbers, punctuation and prosigns.",
    metaTitle: "Morse Code Translator \u2014 Free Text to Morse Code & Decoder",
    metaDescription:
      "Free Morse code translator. Convert text to Morse code and decode Morse code to text, play Morse as sound at adjustable speed, and look up the full International Morse code chart.",
    faq: [
      {
        question: "How does the Morse code translator work?",
        answer:
          "Type text and each letter, number and punctuation mark is replaced by its International Morse code pattern. Letters are separated by a space and words by a slash ( / ). To decode, paste Morse code with spaces between letters, and the tool looks up each group and returns the matching character.",
      },
      {
        question: "What is SOS in Morse code?",
        answer:
          "SOS is ... --- ... : three dots, three dashes, three dots. It lasts 27 timing units when sent as three letters. Sent as one continuous prosign without letter gaps, ...---... is the international distress signal.",
      },
      {
        question: "What is HELLO WORLD in Morse code?",
        answer:
          "HELLO WORLD is .... . .-.. .-.. --- / .-- --- .-. .-.. -.. . It takes 111 timing units, which is about 8.9 seconds at 15 words per minute.",
      },
      {
        question: "How do I separate letters and words in Morse code?",
        answer:
          "In written Morse code, letters are separated by one space and words by a slash or a longer gap. This decoder also accepts a vertical bar (|), a line break or three or more spaces as a word break.",
      },
      {
        question: "Does Morse code distinguish uppercase and lowercase letters?",
        answer:
          "No. Morse code has one pattern per letter, so decoded text is shown in capital letters. Accented letters such as \u00e9 are sent as the plain letter.",
      },
      {
        question: "Can this Morse code translator play sound?",
        answer:
          "Yes. Click Play sound to hear the Morse code as tones, and use the Speed slider to choose between 5 and 40 words per minute. The playback time is calculated from the standard rule that one timing unit lasts 1.2 divided by the WPM in seconds.",
      },
      {
        question: "What are dots, dashes and timing units in Morse code?",
        answer:
          "A dot lasts 1 unit and a dash lasts 3 units. Symbols inside a letter are separated by 1 unit of silence, letters by 3 units and words by 7 units. One unit lasts 1.2 / WPM seconds, so at 15 WPM it is 0.08 seconds.",
      },
      {
        question: "Can Morse code include numbers and punctuation?",
        answer:
          "Yes. Numbers use five symbols each, for example 1 is .---- and 0 is -----. Punctuation has its own patterns, such as the full stop .-.-.-, the comma --..--, the question mark ..--.. and the @ sign .--.-..",
      },
      {
        question: "Is this Morse code translator free and private?",
        answer:
          "Yes. It is free with no signup, and every translation runs in your browser. Text you enter is never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["binary-translator", "word-counter", "markdown-to-html", "diff-checker", "date-calculator"],
  },
  {
    slug: "inches-to-feet",
    keyword: "inches to feet",
    title: "Inches to Feet Converter",
    description:
      "Convert inches to feet and feet to inches instantly. Enter inches to get decimal feet, the same length as feet plus leftover inches, yards and centimeters, or enter decimal feet, or feet and inches, to get total inches. Every result uses the exact 12 inches in a foot and shows the formula, with reference tables for common inch and foot values.",
    metaTitle: "Inches to Feet Converter — Free Inches to Feet Calculator",
    metaDescription:
      "Free inches to feet converter. Divide inches by 12 to get decimal feet and feet plus inches, or multiply feet by 12 to get inches. Includes yards, centimeters and quick tables.",
    faq: [
      {
        question: "How do I convert inches to feet?",
        answer:
          "Divide the length in inches by 12. For example, 30 inches ÷ 12 = 2.5 feet, and 18 inches ÷ 12 = 1.5 feet. One foot is exactly 12 inches, so the conversion is exact.",
      },
      {
        question: "How many feet is 1 inch?",
        answer:
          "One inch is 1 ÷ 12 = 0.083333 feet, which is one twelfth of a foot.",
      },
      {
        question: "How do I convert feet to inches?",
        answer:
          "Multiply the length in feet by 12. One foot is 12 inches, 5 feet is 60 inches, and 1.5 feet is 18 inches.",
      },
      {
        question: "How many inches are in a foot?",
        answer:
          "There are exactly 12 inches in one foot. Three feet make one yard, which is 36 inches.",
      },
      {
        question: "How do I write inches as feet and leftover inches?",
        answer:
          "Divide the inches by 12. The whole-number part is the feet, and the remainder is the leftover inches. For 30 inches, 30 ÷ 12 = 2 remainder 6, so 30 inches is 2 ft 6 in. For 100 inches, 100 ÷ 12 = 8 remainder 4, so 100 inches is 8 ft 4 in.",
      },
      {
        question: "How do I convert feet and inches to total inches?",
        answer:
          "Multiply the feet by 12 and add the leftover inches. For 5 ft 6 in: (5 × 12) + 6 = 66 inches. As decimal feet, 66 ÷ 12 = 5.5 feet.",
      },
      {
        question: "How many feet is 100 inches?",
        answer:
          "100 inches ÷ 12 = 8.333333 feet, which is 8 ft 4 in, because 8 × 12 = 96 and 100 − 96 = 4.",
      },
      {
        question: "Is decimal feet the same as feet and inches?",
        answer:
          "They describe the same length in different forms. 2.5 feet is 2 ft 6 in, because the 0.5 foot is 0.5 × 12 = 6 inches. Do not read 2.5 feet as 2 ft 5 in.",
      },
      {
        question: "Is this inches to feet converter free and private?",
        answer:
          "Yes. It is free with no signup, and every conversion runs in your browser. Numbers you enter are never sent to or stored on a server.",
      },
    ],
    relatedSlugs: ["feet-to-meters", "mm-to-inches", "cm-to-inches", "square-footage-calculator", "acres-to-square-feet"],
  },

  {
    slug: "time-card-calculator",
    keyword: "time card calculator",
    title: "Time Card Calculator",
    description:
      "Add up the hours on a weekly time card. Enter the start time, end time and unpaid break for each day to get daily and total hours in hours and minutes and in decimal hours, with overnight shifts, optional rounding to 5, 6 or 15 minutes, overtime after a weekly threshold, and gross pay from an hourly rate.",
    metaTitle: "Time Card Calculator — Weekly Work Hours, Overtime & Pay",
    metaDescription:
      "Free time card calculator. Enter start, end and break times for each day to total weekly hours in hours:minutes and decimal hours, with overtime and gross pay.",
    faq: [
      {
        question: "How do I calculate hours on a time card?",
        answer:
          "Subtract the start time from the end time for each day, subtract any unpaid break, then add the days together. A shift from 8:00 AM to 5:00 PM with a 30-minute lunch is 9 hours minus 0.5 hours = 8.5 hours. Five such days total 42.5 hours.",
      },
      {
        question: "How do I convert time card minutes to decimal hours?",
        answer:
          "Divide the minutes by 60. 15 minutes is 0.25 hours, 30 minutes is 0.5 hours, and 45 minutes is 0.75 hours. So 8 hours 45 minutes is 8.75 hours, and a week of 42 hours 30 minutes is 42.5 hours.",
      },
      {
        question: "How does the time card calculator handle overnight shifts?",
        answer:
          "If the end time is earlier than the start time, the calculator assumes the shift ended the next day and adds 24 hours. A shift from 10:00 PM to 6:30 AM is 8.5 hours, or 8 hours after a 30-minute unpaid break.",
      },
      {
        question: "How is overtime calculated?",
        answer:
          "Hours above the overtime threshold are overtime. With the default 40-hour weekly threshold, a 42.5-hour week has 40 regular hours and 2.5 overtime hours. You can change the threshold or leave it blank to turn overtime off.",
      },
      {
        question: "How do I calculate pay from a time card?",
        answer:
          "Multiply regular hours by the hourly rate, and overtime hours by the hourly rate times the overtime multiplier. For 44.75 hours at $18.50 with overtime after 40 hours at 1.5×: 40 × 18.50 = $740.00, and 4.75 × 18.50 × 1.5 = $131.81, for $871.81 gross pay.",
      },
      {
        question: "What does rounding to the nearest 15 minutes mean?",
        answer:
          "Each day's worked time is rounded to the nearest quarter hour. 7 minutes or less rounds down, and 8 minutes or more rounds up. A day of 8 hours 23 minutes (503 minutes) rounds to 8 hours 30 minutes. You can also round to the nearest 5 or 6 minutes, or use exact minutes.",
      },
      {
        question: "Should I subtract lunch breaks?",
        answer:
          "Subtract unpaid meal breaks. Paid rest breaks are usually counted as time worked, so leave them out of the break minutes. Check your employer's policy, because break rules vary.",
      },
      {
        question: "Can I use it for a two-week pay period?",
        answer:
          "Yes. Use + Add day to add rows beyond the seven weekdays, and set the overtime threshold to match your pay period, or leave it blank if overtime is worked out weekly.",
      },
      {
        question: "Is my data sent to a server?",
        answer:
          "No. Every calculation runs in your browser, so the times and pay rates you enter never leave your device.",
      },
    ],
    relatedSlugs: ["date-calculator", "tip-calculator", "percentage-calculator", "fd-calculator", "margin-calculator"],
  },
  {
    "slug": "amortization-calculator",
    "keyword": "amortization calculator",
    "title": "Amortization Calculator",
    "description": "Work out the monthly payment on a fixed-rate mortgage, car loan, personal loan or business loan. Enter the amount borrowed, annual interest rate and loan term to see a full amortization schedule showing principal, interest and the remaining balance, and add extra monthly payments to see how much sooner you could pay off the loan.",
    "metaTitle": "Amortization Calculator — Loan Payment & Schedule with Extra Payments",
    "metaDescription": "Free amortization calculator with a monthly and yearly loan schedule. See principal, interest and remaining balance, test extra payments, and download a CSV.",
    "faq": [
      {
        "question": "What is an amortization calculator?",
        "answer": "An amortization calculator shows how a loan is repaid through regular payments. For each payment, it splits the amount between interest on the outstanding balance and repayment of the principal, then shows the balance left."
      },
      {
        "question": "How do you calculate an amortization payment?",
        "answer": "For a fixed-rate loan with monthly payments, use M = P × r ÷ (1 − (1 + r)^−n). P is the loan amount, r is the annual interest rate divided by 12, and n is the number of monthly payments. For example, $10,000 at 6% over 36 months costs $304.22 per month."
      },
      {
        "question": "Why is so much of my early payment interest?",
        "answer": "Each month's interest is based on the balance still owed. That balance is highest at the beginning, so the interest portion is largest then. As the balance falls, more of the same payment goes toward principal."
      },
      {
        "question": "What happens if I make extra payments?",
        "answer": "This calculator applies every extra payment directly to principal. Paying an extra $100 each month on a $10,000 loan at 6% for 36 months reduces the payoff time from 36 to 27 months and saves $250.25 in interest, assuming no prepayment fees."
      },
      {
        "question": "Why is my last payment different?",
        "answer": "The monthly payment and each month's interest are rounded to the nearest cent. The final payment clears exactly what remains, so it can differ slightly from earlier payments. Extra payments also usually make the last payment smaller."
      },
      {
        "question": "Can I calculate a zero-interest loan?",
        "answer": "Yes. Enter 0% as the annual interest rate. The calculator divides the amount borrowed by the number of months. For example, $1,200 over 12 months at 0% is $100.00 per month."
      },
      {
        "question": "Does this include taxes, insurance or loan fees?",
        "answer": "No. It calculates principal and interest only. If your mortgage bill includes property taxes and insurance, or your loan has origination or prepayment fees, your actual costs will be higher."
      },
      {
        "question": "Can I use it for an adjustable-rate loan?",
        "answer": "It models a fixed interest rate for the entire term. You can make a rough estimate for an adjustable-rate loan by entering the current balance and treating the remaining term as a new loan at a chosen rate, but the lender's recalculation may differ."
      },
      {
        "question": "Is my loan information stored?",
        "answer": "No. The calculator and CSV download work entirely in your browser. The loan details you enter are not sent to or saved on our servers."
      }
    ],
    "relatedSlugs": [
      "percentage-calculator",
      "fd-calculator",
      "margin-calculator",
      "date-calculator",
      "ratio-calculator"
    ]
  },
  {
    "slug": "deck-calculator",
    "keyword": "deck calculator",
    "title": "Deck Calculator",
    "description": "Estimate the deck boards, joists, screws and railing needed for a rectangular deck. Enter the deck dimensions, board size, gaps and framing spacing to compare layouts, include a waste allowance and work out the material cost with sales tax.",
    "metaTitle": "Deck Calculator — Deck Boards, Joists, Screws & Cost",
    "metaDescription": "Free deck calculator for wood and composite decks. Estimate decking boards, joists, screws, railing and material cost, including gaps and waste.",
    "faq": [
      {
        "question": "How do I calculate how many deck boards I need?",
        "answer": "Convert the width across the rows to inches, add one gap, and divide by the actual board width plus the gap. Round up to get the number of rows. Multiply by the number of boards needed for each row, then add waste. A 16 × 12 ft deck with 5.5-inch-wide, 16 ft boards and 0.25-inch gaps needs 26 rows, or 29 boards with 10% waste."
      },
      {
        "question": "How many joists do I need for a deck?",
        "answer": "For straight decking laid across the joists, divide the dimension along the deck boards by the maximum joist spacing, round up, and add one joist for the end. A 16 ft length with joists 16 inches on center needs 13 joists. Add extra framing for rim boards, beams, blocking or joints as required."
      },
      {
        "question": "How many screws are needed per deck board?",
        "answer": "Face-screwed deck boards commonly use two screws where each board crosses a joist. Board ends meeting at a joint need fasteners on both sides. Hidden fastener systems use different clips or screws, so check the product packaging and enter the appropriate quantity."
      },
      {
        "question": "How much extra decking should I buy for waste?",
        "answer": "About 10% is a common allowance for a simple rectangular deck with straight boards. Diagonal layouts, picture frames and decks with many cutouts usually need more, often around 15% or higher. Check your cutting plan before placing the order."
      },
      {
        "question": "Does the calculator work for composite decking?",
        "answer": "Yes. Enter the actual width of the composite board, the manufacturer's recommended gap and the allowed joist spacing. The same row and length calculations apply to wood and composite decking installed in a straight layout."
      },
      {
        "question": "Can I use this deck calculator for an L-shaped deck?",
        "answer": "Yes, with separate calculations. Divide the L shape into two non-overlapping rectangles and calculate each one. If they share a boundary, you may be able to combine some joists, fasteners and offcuts, and you should remove railing along the shared edge."
      },
      {
        "question": "Does the estimated cost include labor and all framing?",
        "answer": "No. The total covers deck boards, joists, deck screws and railing sections, plus any sales tax you enter. It excludes labor, footings, beams, rim joists, hardware, stairs and delivery."
      },
      {
        "question": "Why does the calculator say the last row must be ripped?",
        "answer": "The deck width rarely equals an exact number of full boards and gaps. The calculator assigns any remaining width to the final row. You can distribute that difference across the layout, for example by trimming the boards on both outer edges."
      }
    ],
    "relatedSlugs": [
      "square-footage-calculator",
      "siding-calculator",
      "roofing-calculator",
      "gravel-calculator",
      "cubic-yard-calculator",
      "inches-to-feet",
      "fence-calculator"
    ]
  },
  {
    "slug": "fence-calculator",
    "keyword": "fence calculator",
    "title": "Fence Calculator",
    "description": "Calculate how many fence posts, pickets, rails, panels and bags of concrete you need for your yard. Include gates and waste, and estimate material costs for a picket fence or prefabricated panels.",
    "metaTitle": "Fence Calculator — Posts, Panels, Pickets & Concrete",
    "metaDescription": "Free fence calculator for posts, pickets, rails, panels and concrete. Add gates and waste to estimate fence materials and costs for rectangular or custom yards.",
    "faq": [
      {
        "question": "How many fence posts do I need for 100 feet of fence?",
        "answer": "With posts at most 8 ft apart, a straight 100 ft fence needs 100 / 8 = 12.5, rounded up to 13 sections. A fence with no gates and two free ends needs one more post than sections, so it needs 14 posts. Corners and gates can change this count."
      },
      {
        "question": "How far apart should fence posts be?",
        "answer": "Many residential wood and panel fences use posts about 6 to 8 ft apart, measured center to center. Follow the panel or rail manufacturer's instructions, and use closer spacing if wind, fence height or the material requires it."
      },
      {
        "question": "Do I need fewer posts for a fence that goes all the way around my yard?",
        "answer": "A closed fence has the same number of posts as it has sections and gates combined, because the final section connects back to the starting post. An open fence has one additional post. An attached fence still gets its own end post in this calculator."
      },
      {
        "question": "How many pickets are in an 8 ft fence section?",
        "answer": "An 8 ft section measured center to center needs about 17 pickets if the pickets are 5.5 inches wide with 0.25-inch gaps. The exact number of boards you install depends on the clear space between posts and whether you overlap pickets onto the posts."
      },
      {
        "question": "How much concrete do I need per fence post?",
        "answer": "A 10-inch-diameter hole filled to a depth of 30 inches around a 3.5-inch square post needs about 1.15 cu ft of concrete, or roughly two bags yielding 0.60 cu ft each. The calculator totals all holes before rounding up to whole bags, so use the group total when buying."
      },
      {
        "question": "Does the fence calculator work with vinyl or metal panels?",
        "answer": "Yes. Choose prefabricated panels and enter the maximum post spacing specified by the manufacturer. It subtracts gate widths and counts one panel for each section, plus your waste allowance."
      },
      {
        "question": "What should I do if a gate is in the middle of a fence run?",
        "answer": "Use custom runs and select the connected layout. Split that straight run into the fence before the gate, a separate run containing only the gate, and the fence after the gate. Add the gate to that middle run and set its width equal to the run. Connected runs share their posts, so the count remains consistent."
      },
      {
        "question": "Is the fence calculator free?",
        "answer": "Yes. It is free to use with no signup, and all calculations run in your browser."
      }
    ],
    "relatedSlugs": [
      "deck-calculator",
      "gravel-calculator",
      "cubic-feet-calculator",
      "cubic-yard-calculator",
      "square-footage-calculator"
    ]
  },
  {
    "slug": "tile-calculator",
    "keyword": "tile calculator",
    "title": "Tile Calculator",
    "description": "Calculate how many tiles and boxes you need for floors, walls and backsplashes. Combine multiple surfaces, subtract openings, allow for cutting waste, and estimate grout, mortar and material costs.",
    "metaTitle": "Tile Calculator — Tiles, Boxes, Grout, Mortar & Cost",
    "metaDescription": "Free tile calculator for floors and walls. Find how many tiles, boxes, grout and mortar you need, with waste allowances and estimated material costs.",
    "faq": [
      {
        "question": "How many 12 × 12 inch tiles do I need for 100 square feet?",
        "answer": "Each 12 × 12 in tile covers 1 sq ft, so 100 sq ft needs 100 tiles before waste. With a 10% waste allowance, the estimate is 110 tiles. Round up again to full boxes if that is how the tile is sold."
      },
      {
        "question": "How much extra tile should I buy for waste?",
        "answer": "About 10% is a common starting allowance for a simple straight layout. Diagonal and herringbone patterns create more cut pieces, so this calculator suggests 15% and 20% respectively. Rooms with many corners or fragile natural stone may need more."
      },
      {
        "question": "Can I calculate tiles for an L-shaped room?",
        "answer": "Yes. Divide the room into rectangles that do not overlap and add each rectangle as a separate surface. The calculator combines their areas and rounds up only after totaling the project."
      },
      {
        "question": "Does the calculator subtract grout lines?",
        "answer": "No. It divides the area to tile by the area of one tile and does not reduce that figure for grout joints. Ignoring the joints gives a slightly more conservative tile count, which helps cover cuts and breakage."
      },
      {
        "question": "How do I use the tile calculator for mosaic sheets?",
        "answer": "Enter the length and width of one complete mosaic sheet, and enter the number of sheets packed in each box. The results will then count sheets rather than the small individual pieces on each sheet."
      },
      {
        "question": "What grout and mortar coverage should I enter?",
        "answer": "Use the coverage information on the product packaging or the manufacturer's technical data sheet. Grout coverage depends on tile size, joint width and joint depth. Mortar coverage depends on the trowel size, the substrate and whether you back-butter the tiles."
      },
      {
        "question": "Can I use this calculator for two different types of tile?",
        "answer": "Run a separate calculation for each type, such as one for bathroom floor tile and another for shower wall tile. Each calculation assumes that all of its surfaces use the same tile and laying pattern."
      },
      {
        "question": "Is the tile calculator free?",
        "answer": "Yes. It is free to use with no signup, and all calculations run in your browser."
      }
    ],
    "relatedSlugs": [
      "square-footage-calculator",
      "siding-calculator",
      "deck-calculator",
      "cubic-feet-calculator",
      "roofing-calculator"
    ]
  },
];

export function getAllTools(): ToolDefinition[] {
  return tools;
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.slug === slug);
}

/** Keywords already published — use before adding a new tool to avoid duplicates. */
export function listExistingKeywords(): string[] {
  return tools.map((tool) => tool.keyword.toLowerCase().trim());
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  // 3–5 related tools: same-category picks first, then the hand-picked list.
  const sameCategory =
    getCategoryForSlug(tool.slug)?.slugs.filter((s) => s !== tool.slug) ?? [];
  const preferred = tool.relatedSlugs.filter((s) => sameCategory.includes(s));
  const ordered = [
    ...preferred,
    ...sameCategory,
    ...tool.relatedSlugs,
    ...tools.map((t) => t.slug),
  ];
  const seen = new Set<string>([tool.slug]);
  const result: ToolDefinition[] = [];
  for (const slug of ordered) {
    if (seen.has(slug)) continue;
    seen.add(slug);
    const found = getToolBySlug(slug);
    if (found) result.push(found);
    if (result.length === 5) break;
  }
  return result;
}
