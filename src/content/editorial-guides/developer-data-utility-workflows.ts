import type { EditorialGuide } from "./types";

export const developerDataWorkflowsGuide: EditorialGuide = {
  slug: "developer-data-utility-workflows",
  title: "Developer & Data Utility Workflows: Encoding, Formatting & Quick Diagnostics",
  metaTitle: "Developer & Data Workflows: Formatting, Converting, Diffing & Encoding",
  metaDescription:
    "Practical workflows for formatting and validating JSON, XML and SQL, converting XML to JSON and JSON to CSV, comparing files, previewing HTML, calculating subnets, and encoding text in binary or Morse code.",
  summary:
    "Step-by-step workflows for cleaning up, validating, converting and comparing data, plus quick diagnostics for subnets and text encodings, using free in-browser tools.",
  categoryIds: ["developer", "everyday"],
  relatedToolSlugs: [
    "json-formatter",
    "xml-formatter",
    "sql-formatter",
    "xml-to-json-converter",
    "json-to-csv-converter",
    "markdown-to-html",
    "diff-checker",
    "html-viewer",
    "ip-subnet-calculator",
    "binary-translator",
    "morse-code-translator",
    "word-counter",
  ],
  publishedAt: "2026-12-27",
  updatedAt: "2026-12-27",
  intro: [
    {
      type: "p",
      text: "A lot of development and data work is not writing new code. It is making sense of data that arrives in an awkward shape: a minified API response on one line, an XML export from an older system, a SQL query copied from a log, or two versions of a configuration file that behave differently. Small browser utilities can turn these chores into a few seconds of work.",
    },
    {
      type: "p",
      text: "This guide describes practical workflows that combine the developer and data tools on this site. Each workflow starts with a common problem and walks through the steps to diagnose or fix it.",
    },
  ],
  sections: [
    {
      id: "json",
      heading: "1. Formatting and validating JSON",
      blocks: [
        {
          type: "p",
          text: "JSON from APIs and logs is often minified to save space, which makes it hard to read. The [JSON Formatter](/tools/json-formatter) pretty-prints JSON with indentation, can minify it again, can sort keys, and reports syntax errors with line and column numbers.",
        },
        { type: "h3", text: "Workflow: an API response will not parse" },
        {
          type: "ol",
          items: [
            "Paste the response into the JSON formatter.",
            "If it formats successfully, the JSON is syntactically valid, and the problem is probably in how your code reads a field.",
            "If it reports an error, go to the reported line and column. Common causes are a trailing comma, a missing comma between items, single quotes instead of double quotes, or an unquoted key.",
            "Fix the issue and format again until the document is valid.",
          ],
        },
        {
          type: "pre",
          text: "Invalid: {\"name\": \"Ada\", \"tags\": [\"math\", \"code\",]}\n                                   trailing comma ^\n\nValid:   {\n  \"name\": \"Ada\",\n  \"tags\": [\"math\", \"code\"]\n}",
        },
        {
          type: "p",
          text: "Sorting keys is useful when you want to compare two JSON documents that contain the same data in a different key order. Once both are formatted and sorted the same way, differences stand out.",
        },
      ],
    },
    {
      id: "xml-sql",
      heading: "2. XML and SQL formatting",
      blocks: [
        {
          type: "p",
          text: "XML has similar problems: deeply nested elements on one line, and errors caused by unclosed or mismatched tags. The [XML Formatter](/tools/xml-formatter) pretty-prints XML while keeping comments and CDATA sections intact, and validates the structure.",
        },
        {
          type: "pre",
          text: "Before: <order id=\"A1\"><item sku=\"X9\"><qty>2</qty></item></order>\n\nAfter:  <order id=\"A1\">\n          <item sku=\"X9\">\n            <qty>2</qty>\n          </item>\n        </order>",
        },
        {
          type: "p",
          text: "SQL copied from application logs or query builders is often a single long line. The [SQL Formatter](/tools/sql-formatter) lays out clauses such as SELECT, FROM, WHERE and JOIN on separate lines with consistent indentation, which makes it much easier to see which tables are joined and which conditions apply.",
        },
        {
          type: "pre",
          text: "Before: select u.id, u.email from users u join orders o on o.user_id = u.id where o.total > 100;\n\nAfter:  SELECT\n          u.id,\n          u.email\n        FROM\n          users u\n          JOIN orders o ON o.user_id = u.id\n        WHERE\n          o.total > 100;",
        },
      ],
    },
    {
      id: "convert",
      heading: "3. Converting between data formats",
      blocks: [
        { type: "h3", text: "XML to JSON" },
        {
          type: "p",
          text: "Many integrations still exchange XML, while modern application code usually prefers JSON. The [XML to JSON Converter](/tools/xml-to-json-converter) converts an XML document into JSON. Before converting, format and validate the XML so that structural errors are fixed first. After converting, check how attributes and repeated elements are represented, because XML attributes have no direct equivalent in JSON and converters represent them in a specific way.",
        },
        { type: "h3", text: "JSON to CSV" },
        {
          type: "p",
          text: "When someone needs to open API data in a spreadsheet, CSV is usually the easiest format. The [JSON to CSV Converter](/tools/json-to-csv-converter) turns an array of JSON objects into rows and columns.",
        },
        {
          type: "pre",
          text: "Input:  [\n  {\"id\": 1, \"name\": \"Ada\", \"city\": \"Singapore\"},\n  {\"id\": 2, \"name\": \"Linus\", \"city\": \"Helsinki\"}\n]\n\nOutput: id,name,city\n        1,Ada,Singapore\n        2,Linus,Helsinki",
        },
        {
          type: "p",
          text: "CSV is flat, so nested objects and arrays do not map neatly to columns. If your data is nested, decide whether to flatten it or keep nested values as text before converting. Values containing commas are normally wrapped in quotes in CSV.",
        },
        { type: "h3", text: "Markdown to HTML" },
        {
          type: "p",
          text: "Documentation and notes are often written in Markdown. The [Markdown to HTML Converter](/tools/markdown-to-html) converts headings, emphasis, links and lists into HTML that can be pasted into a web page or content management system. If you need to check the length of the text, paste it into the [Word Counter](/tools/word-counter).",
        },
      ],
    },
    {
      id: "diff",
      heading: "4. Comparing versions with a diff checker",
      blocks: [
        {
          type: "p",
          text: "When something stopped working after a change, the fastest diagnostic is often to compare the old and new versions. The [Diff Checker](/tools/diff-checker) highlights lines that were added, removed or changed between two texts.",
        },
        { type: "h3", text: "Workflow: a configuration change broke a deployment" },
        {
          type: "ol",
          items: [
            "Format both versions first if they are JSON or XML, so that differences in whitespace do not hide real changes.",
            "Paste the last known good version on one side and the current version on the other.",
            "Review each highlighted line. Look for changed values, removed keys and renamed fields.",
            "If the files contain secrets, remove or mask them before pasting.",
          ],
        },
        {
          type: "p",
          text: "Diffs are also useful for reviewing generated output, such as checking that a code generator or migration changed only what you expected.",
        },
      ],
    },
    {
      id: "html",
      heading: "5. Previewing HTML safely",
      blocks: [
        {
          type: "p",
          text: "The [HTML Viewer](/tools/html-viewer) renders HTML so you can see how markup looks without saving a file and opening it separately. It is useful for checking email templates, snippets from a CMS, or HTML produced by the Markdown converter.",
        },
        {
          type: "ul",
          items: [
            "Preview the markup, then compare it with the source to find missing closing tags.",
            "Check headings, lists and links render as expected.",
            "Be careful with HTML from unknown sources; treat it as untrusted content.",
          ],
        },
      ],
    },
    {
      id: "subnet",
      heading: "6. Quick subnet diagnostics",
      blocks: [
        {
          type: "p",
          text: "Network configuration often uses CIDR notation, such as 192.168.1.0/24. The [IP Subnet Calculator](/tools/ip-subnet-calculator) shows the subnet mask, network address, broadcast address and number of usable hosts for an address and prefix.",
        },
        {
          type: "pre",
          text: "Usable hosts = 2 ^ (32 − prefix) − 2",
        },
        {
          type: "table",
          caption: "Common IPv4 prefixes",
          headers: ["Prefix", "Subnet mask", "Total addresses", "Usable hosts"],
          rows: [
            ["/24", "255.255.255.0", "256", "254"],
            ["/25", "255.255.255.128", "128", "126"],
            ["/26", "255.255.255.192", "64", "62"],
            ["/27", "255.255.255.224", "32", "30"],
            ["/28", "255.255.255.240", "16", "14"],
            ["/30", "255.255.255.252", "4", "2"],
          ],
        },
        { type: "h3", text: "Worked example: 192.168.1.130/26" },
        {
          type: "p",
          text: "A /26 prefix leaves 6 host bits, so each subnet has 2^6 = 64 addresses. The block size in the last octet is 64, so the subnets start at 0, 64, 128 and 192. The address 130 falls in the block starting at 128. The network address is 192.168.1.128, and the broadcast address is 192.168.1.191. Usable hosts are 64 − 2 = 62, from 192.168.1.129 to 192.168.1.190.",
        },
        {
          type: "pre",
          text: "Block size = 256 − 192 = 64\nNetwork    = 192.168.1.128\nBroadcast  = 192.168.1.191\nUsable     = 2^(32 − 26) − 2 = 64 − 2 = 62 (129–190)",
        },
        {
          type: "p",
          text: "The subtraction of 2 accounts for the network and broadcast addresses, which are not assigned to hosts in a traditional IPv4 subnet. Point-to-point links using /31 are a special case defined separately.",
        },
      ],
    },
    {
      id: "encoding",
      heading: "7. Text encoding: binary and Morse code",
      blocks: [
        {
          type: "p",
          text: "Encoding tools are useful for learning how text is represented and for decoding messages.",
        },
        { type: "h3", text: "Binary" },
        {
          type: "p",
          text: "The [Binary Translator](/tools/binary-translator) converts text to binary and binary back to text. In ASCII, each character is represented by a number, usually written as 8 bits. For example, the letter A is 65 in decimal, which is 01000001 in binary, and B is 66, which is 01000010.",
        },
        {
          type: "pre",
          text: "A → 65 → 01000001\nB → 66 → 01000010\n\"AB\" → 01000001 01000010",
        },
        { type: "h3", text: "Morse code" },
        {
          type: "p",
          text: "The [Morse Code Translator](/tools/morse-code-translator) converts text to Morse code and back. Morse code represents letters as dots and dashes. Timing is defined in units: a dot is 1 unit, a dash is 3 units, the gap between parts of a letter is 1 unit, the gap between letters is 3 units, and the gap between words is 7 units.",
        },
        {
          type: "pre",
          text: "S = · · ·\nO = − − −\nS = · · ·\nSOS = · · ·   − − −   · · ·",
        },
      ],
    },
    {
      id: "workflow",
      heading: "8. Putting it together: a typical data cleanup",
      blocks: [
        {
          type: "p",
          text: "Suppose a partner sends an XML export, and a colleague needs it as a spreadsheet. A reliable sequence is:",
        },
        {
          type: "ol",
          items: [
            "Format and validate the XML with the XML formatter, fixing any structural errors.",
            "Convert the XML to JSON with the XML to JSON converter.",
            "Format the JSON and inspect the structure, especially repeated elements.",
            "Convert the JSON to CSV with the JSON to CSV converter.",
            "If the result looks wrong, compare it with an earlier export using the diff checker.",
          ],
        },
        {
          type: "p",
          text: "Working in small steps makes it easier to see where a problem was introduced, and keeps each transformation easy to check.",
        },
      ],
    },
    {
      id: "tips",
      heading: "9. Tips and common mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Trailing commas** are invalid in standard JSON.",
            "**Curly quotes** copied from documents break JSON strings; replace them with straight quotes.",
            "**Whitespace-only differences** can clutter diffs; format both sides first.",
            "**Nested JSON** does not convert cleanly to CSV without flattening.",
            "**Subnet host counts** exclude the network and broadcast addresses for standard prefixes.",
            "**Sensitive data**: these tools run in your browser, but it is still good practice to mask passwords, tokens and personal data before pasting.",
          ],
        },
        {
          type: "p",
          text: "Browse all of these utilities on the [Developer & data tools](/categories/developer) page.",
        },
      ],
    },
  ],
};
