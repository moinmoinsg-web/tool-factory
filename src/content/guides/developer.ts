import type { ToolGuide } from "./types";

export const developerGuides: Record<string, ToolGuide> = {
  "word-counter": {
    howTo: [
      "Paste your text into the box, or start typing.",
      "Watch the counts update as you go: words, characters with and without spaces, sentences and paragraphs.",
      "Edit until you hit your target length, then copy the text back to wherever it needs to go.",
    ],
    examples: [
      {
        title: "Counting a short passage",
        code: "The quick brown fox jumps over the lazy dog. It barked twice!\n\nThen it slept.",
        body: [
          "This text has 15 words. Each run of letters or punctuation between spaces counts as one word, so \"dog.\" and \"twice!\" are single words.",
          "It has 77 characters including spaces and line breaks, and 62 characters without them.",
          "There are 3 sentences, because three spots end in a period or exclamation mark followed by a space or the end of the text. The blank line splits it into 2 paragraphs.",
        ],
      },
    ],
    method: {
      heading: "How words, sentences and paragraphs are counted",
      paragraphs: [
        "Words are counted by splitting the text wherever there is whitespace (spaces, tabs or line breaks). Several spaces in a row still count as one gap, so they never inflate the total.",
        "Characters with spaces count everything you typed, including line breaks. Characters without spaces remove all whitespace first, which is the figure some forms and translators use.",
        "A sentence ends at a period, question mark or exclamation mark followed by a space or the end of the text. Paragraphs are blocks of text separated by at least one blank line.",
      ],
    },
    useCases: [
      "Keeping essays and assignments within a required word range.",
      "Writing meta descriptions, ad copy and social posts that must fit a limit.",
      "Checking cover letters, abstracts and grant applications.",
      "Estimating reading time: at around 200 to 250 words a minute, a 1,000-word article takes about 4 to 5 minutes to read.",
    ],
    tips: [
      "Different tools count hyphenated words, numbers and symbols differently, so allow a small margin when a limit is strict.",
      "Abbreviations such as \"e.g.\" or \"Dr.\" can add extra sentence breaks, so treat the sentence count as a guide.",
      "Paste plain text if possible. Text copied from PDFs can contain hidden line breaks that change the paragraph count.",
      "Character limits on platforms may count emoji or links differently from this tool.",
    ],
  },

  "json-formatter": {
    howTo: [
      "Paste your JSON into the input box.",
      "Choose Beautify to pretty-print it or Minify to collapse it to one line.",
      "Pick 2 spaces, 4 spaces or tabs for indentation, and turn on Sort keys if you want properties in alphabetical order.",
      "If the JSON is invalid, read the error message and the line and column it points to, fix that spot and try again.",
      "Copy or download the result.",
    ],
    examples: [
      {
        title: "Beautifying a minified API response",
        body: [
          "A typical API returns JSON on a single line, which is hard to scan. Pasting it in with Beautify and 2-space indentation puts each property on its own line and indents nested values:",
        ],
        code: 'Input:\n{"name":"Ada","langs":["en","fr"],"active":true}\n\nOutput:\n{\n  "name": "Ada",\n  "langs": [\n    "en",\n    "fr"\n  ],\n  "active": true\n}',
      },
      {
        title: "Finding an error",
        body: [
          "If you paste {\"a\": 1,} the formatter reports a parse error near the closing brace, because strict JSON does not allow a trailing comma. Remove the comma and the output appears.",
        ],
      },
    ],
    method: {
      heading: "How the formatter works",
      paragraphs: [
        "The input is parsed with your browser's built-in JSON parser, the same one web apps use. If parsing succeeds, the data is written back out with your chosen indentation, or with no whitespace at all for Minify.",
        "Formatting never changes the data itself. Values, types and array order stay exactly as they were. Sort keys only reorders the properties inside objects, including nested ones.",
      ],
    },
    useCases: [
      "Reading API responses and webhook payloads while debugging.",
      "Tidying configuration files such as package.json or app settings.",
      "Minifying JSON to save space before embedding it in code or sending it over the network.",
      "Sorting keys so two JSON files can be compared line by line in a diff tool.",
    ],
    tips: [
      "JSON requires double quotes around keys and strings. Single quotes, comments and trailing commas are the most common causes of errors.",
      "Very large numbers (more than about 15 to 16 significant digits) can lose precision in JavaScript. Store long IDs as strings.",
      "Minify only for machines. Keep a formatted copy for people who will edit the file.",
      "Use the Diff Checker after sorting keys to see what changed between two versions.",
    ],
  },

  "xml-to-json-converter": {
    howTo: [
      "Paste XML into the input box or upload an .xml file.",
      "Check the JSON output on the right. It updates as soon as the XML is valid.",
      "Adjust the options: attribute prefix (default @), include attributes, detect numbers and booleans, and always use arrays.",
      "Copy the JSON or download it as a .json file.",
    ],
    examples: [
      {
        title: "A book record with attributes and repeated tags",
        body: [
          "The root element becomes the top-level key. The id attribute becomes \"@id\", and because number detection is on by default, \"7\" becomes the number 7. The two <tag> elements share a name under the same parent, so they become an array:",
        ],
        code: 'Input:\n<book id="7">\n  <title>Dune</title>\n  <tag>sci-fi</tag>\n  <tag>classic</tag>\n</book>\n\nOutput:\n{\n  "book": {\n    "@id": 7,\n    "title": "Dune",\n    "tag": [\n      "sci-fi",\n      "classic"\n    ]\n  }\n}',
      },
    ],
    method: {
      heading: "How XML maps to JSON",
      paragraphs: [
        "XML and JSON describe data differently, so a converter has to follow consistent rules. Here, each element becomes a property named after the tag. Attributes become properties with a prefix so they cannot clash with child elements of the same name.",
        "Elements that contain only text become plain values. If an element has text as well as attributes or children, the text is stored under a #text key. Repeated sibling elements become arrays, and CDATA sections are treated as text.",
        "The XML is parsed by your browser, so it must be well-formed before any JSON is produced.",
      ],
    },
    useCases: [
      "Moving data from older SOAP or XML APIs into modern JavaScript apps.",
      "Inspecting RSS feeds, sitemaps and configuration files in a friendlier format.",
      "Preparing XML exports for tools that only accept JSON.",
      "Learning how a document's structure looks as nested objects.",
    ],
    tips: [
      "Turn off number detection for IDs, ZIP codes and phone numbers so leading zeros are kept.",
      "If a list sometimes has one item and sometimes many, turn on Always use arrays so your code always receives an array.",
      "Escape special characters in XML text: & must be written &amp; and < must be &lt;.",
      "Namespaced tags keep their prefix (for example \"dc:title\"), so reference them with bracket notation in JavaScript.",
    ],
  },

  "json-to-csv-converter": {
    howTo: [
      "Paste your JSON or upload a .json file. An array of objects works best.",
      "Choose a delimiter: comma, semicolon, tab or pipe.",
      "Leave Flatten nested objects on to turn nested fields into their own columns, or turn it off to keep them as JSON text.",
      "Review the CSV preview, then copy it or download a file that opens in Excel, Google Sheets or Numbers.",
    ],
    examples: [
      {
        title: "Two records with a nested field",
        body: [
          "Every key that appears in any object becomes a column, in the order it first appears. The nested stats object is flattened into a stats.users column, and Ada's missing city becomes an empty cell:",
        ],
        code: 'Input:\n[\n  {"name": "Ada", "stats": {"users": 5}},\n  {"name": "Linus", "stats": {"users": 12}, "city": "Helsinki"}\n]\n\nOutput:\nname,stats.users,city\nAda,5,\nLinus,12,Helsinki',
      },
    ],
    method: {
      heading: "How the conversion works",
      paragraphs: [
        "Each object becomes one row. The converter scans every object to build the header row, so no field is lost when records have different keys.",
        "Nested objects are flattened with dot notation. Arrays of simple values are joined into one cell, while arrays of objects are kept as JSON text in the cell.",
        "Values that contain the delimiter, quotes or line breaks are wrapped in quotes and escaped following the standard CSV rules, so the file imports cleanly.",
      ],
    },
    useCases: [
      "Opening API data in a spreadsheet for analysis or reporting.",
      "Sharing exported records with colleagues who do not work with JSON.",
      "Importing data into CRMs, email tools or databases that accept CSV.",
      "Making quick charts from JSON logs or survey results.",
    ],
    tips: [
      "Use semicolons if your version of Excel expects them (common in Europe), or tabs if your data contains many commas.",
      "Excel may strip leading zeros or turn long numbers into scientific notation. Import the column as text if that matters.",
      "Deeply nested data produces many columns. Consider extracting just the array you need first.",
      "If your JSON wraps the records, for example {\"data\": [...]}, the converter unwraps a single array automatically.",
    ],
  },

  "xml-formatter": {
    howTo: [
      "Paste XML into the input box or upload an .xml file.",
      "Choose Beautify to indent it or Minify to remove whitespace between tags.",
      "Pick 2 spaces, 4 spaces or tabs, and decide whether to keep comments and self-close empty tags.",
      "If the XML is not well-formed, read the parser's error message and fix that spot.",
      "Copy the result or download it as an .xml file.",
    ],
    examples: [
      {
        title: "Beautifying a one-line message",
        body: [
          "Compact XML is valid but hard to read. Beautify with 2-space indentation puts each element on its own line and indents children inside their parent:",
        ],
        code: "Input:\n<note><to>Sam</to><from>Lee</from><body>Lunch at 12?</body></note>\n\nOutput:\n<note>\n  <to>Sam</to>\n  <from>Lee</from>\n  <body>Lunch at 12?</body>\n</note>",
      },
    ],
    method: {
      heading: "How XML formatting works",
      paragraphs: [
        "The formatter parses the document with your browser's XML parser, then writes it back out one element per line, indenting each level of nesting. Minify does the opposite and removes the whitespace between tags.",
        "Only whitespace between tags changes. Element names, attributes, text and CDATA stay the same, and the XML declaration and processing instructions are preserved.",
      ],
    },
    useCases: [
      "Reading SOAP responses, RSS feeds and sitemaps.",
      "Cleaning up Android layouts, Maven pom.xml files and other config files.",
      "Validating XML before sending it to an API.",
      "Minifying XML payloads to reduce size.",
    ],
    tips: [
      "Every opening tag needs a matching closing tag, and the document needs a single root element.",
      "Quote all attribute values, and write & as &amp;. These are the most common parse errors.",
      "Leading and trailing spaces inside text are trimmed when formatting. Wrap a value in CDATA if exact whitespace matters.",
      "<item/> and <item></item> mean the same thing, so choose whichever style your team prefers.",
    ],
  },

  "sql-formatter": {
    howTo: [
      "Paste your SQL query into the input box.",
      "Choose Beautify for readable, indented SQL or Minify for a compact single line.",
      "Pick an indentation size and whether keywords should be uppercase, lowercase or left as typed.",
      "Copy the formatted query into your editor, documentation or code review.",
    ],
    examples: [
      {
        title: "Formatting a one-line query",
        body: [
          "This query is hard to scan on one line. With Beautify, 2-space indentation and uppercase keywords, each clause starts on a new line and the JOIN condition is indented under its join:",
        ],
        code: "Input:\nselect u.id, u.name, count(o.id) as orders from users u left join orders o on o.user_id = u.id where u.active = 1 group by u.id, u.name order by orders desc limit 10;\n\nOutput:\nSELECT u.id,\n  u.name,\n  count(o.id) AS orders\nFROM users u\nLEFT JOIN orders o\n  ON o.user_id = u.id\nWHERE u.active = 1\nGROUP BY u.id, u.name\nORDER BY orders DESC\nLIMIT 10;",
      },
    ],
    method: {
      heading: "How the SQL formatter works",
      paragraphs: [
        "The query is split into tokens: keywords, identifiers, strings, numbers, operators and comments. Major clauses such as SELECT, FROM, WHERE, GROUP BY and ORDER BY start new lines, and join conditions are indented beneath their JOIN.",
        "Formatting changes only whitespace and keyword case. Strings in quotes, table names and values are left untouched, so the query behaves exactly the same.",
      ],
    },
    useCases: [
      "Making long queries readable before a code review.",
      "Cleaning up SQL copied from logs, ORMs or BI tools.",
      "Writing documentation or tutorials with consistent SQL style.",
      "Minifying a query to paste into a config value or a single-line string.",
    ],
    tips: [
      "Format before debugging. Clear indentation makes a missing JOIN condition or a misplaced WHERE much easier to spot.",
      "Check for dialect-specific syntax. Most standard SQL formats well, but unusual vendor extensions may not be laid out perfectly.",
      "Minify removes comments, so keep a formatted copy if comments matter.",
      "Never paste production credentials or sensitive data into any online tool. This one runs in your browser, but it's a good habit.",
    ],
  },

  "diff-checker": {
    howTo: [
      "Paste the original text on the left and the changed text on the right.",
      "Read the result: removed lines are marked as deletions and new lines as additions, with line numbers from each side.",
      "Turn on Ignore case or Ignore whitespace if differences in capitalization or spacing don't matter to you.",
    ],
    examples: [
      {
        title: "Comparing two versions of a config",
        code: "Original:\nport = 8080\nhost = localhost\ndebug = true\n\nChanged:\nport = 8080\nhost = 0.0.0.0\ndebug = true",
        body: [
          "The first and last lines match, so they are shown unchanged. The host line is reported as one removed line (host = localhost) and one added line (host = 0.0.0.0).",
          "If the only change were \"Debug = TRUE\", turning on Ignore case would make the files match. If someone had added extra spaces, Ignore whitespace would hide that noise.",
        ],
      },
    ],
    method: {
      heading: "How the comparison works",
      paragraphs: [
        "The checker compares the two texts line by line and finds the longest sequence of lines they share, the same approach used by tools like git diff. Everything outside that shared sequence is shown as an addition or a removal.",
        "Ignore whitespace collapses runs of spaces and trims each line before comparing. Ignore case compares lines as lowercase. The original text is still displayed as you typed it.",
      ],
    },
    useCases: [
      "Reviewing edits to contracts, essays or documentation.",
      "Comparing configuration files between environments.",
      "Checking what changed between two versions of code without a version control system.",
      "Spotting differences in data exports or lists.",
    ],
    tips: [
      "Format JSON, XML or SQL first so both sides use the same layout. Otherwise one long line hides every change.",
      "A changed line shows as a removal plus an addition, which is normal.",
      "Line endings from different systems (Windows vs Mac or Linux) can make lines look different. Try Ignore whitespace if every line appears changed.",
      "For long documents, sort lists first if the order doesn't matter.",
    ],
  },

  "html-viewer": {
    howTo: [
      "Paste or type HTML (with inline CSS if you like) into the editor.",
      "With live preview on, the rendered page updates as you type. Turn it off and press Run to update only when you choose.",
      "Copy your code when you're happy with the result.",
    ],
    examples: [
      {
        title: "Previewing a simple card",
        code: '<div style="font-family: sans-serif; border: 1px solid #ddd; padding: 16px; border-radius: 8px; max-width: 280px">\n  <h2 style="margin: 0 0 8px">Hello</h2>\n  <p>This is a <strong>preview</strong>.</p>\n  <a href="#">Read more</a>\n</div>',
        body: [
          "Paste this snippet and the preview shows a bordered card with a heading, a paragraph with bold text and a link. Change padding: 16px to 32px and the card grows immediately.",
          "If you forget to close the <strong> tag, the rest of the text turns bold, a quick way to see how browsers handle broken markup.",
        ],
      },
    ],
    method: {
      heading: "How the viewer renders your HTML",
      paragraphs: [
        "Your code is loaded into a sandboxed frame, a mini page inside the page. The browser renders it with the same engine it uses for any website.",
        "The sandbox disables scripts and keeps the preview isolated, so pasted code cannot run JavaScript, read your cookies or change the main page. Nothing is sent to a server.",
      ],
    },
    useCases: [
      "Checking an email template or newsletter snippet before sending.",
      "Testing small layout and CSS changes quickly.",
      "Learning HTML and seeing the effect of each tag.",
      "Viewing HTML copied from a CMS, an email source or a support ticket.",
    ],
    tips: [
      "JavaScript does not run in the preview by design. Use a full development environment for interactive code.",
      "Relative links and images (like images/logo.png) won't load. Use full URLs starting with https://.",
      "Email clients support far less CSS than browsers, so test real emails in the clients you care about.",
      "Use a <style> block or inline styles. External stylesheets need a full URL.",
    ],
  },

  "ip-subnet-calculator": {
    howTo: [
      "Enter an IPv4 address, such as 192.168.10.77.",
      "Enter the prefix length (for example /26) or the subnet mask (255.255.255.192).",
      "Read the network address, broadcast address, first and last usable host, host counts, subnet and wildcard masks, IP class and whether the address is private.",
    ],
    examples: [
      {
        title: "192.168.10.77/26",
        body: [
          "A /26 prefix means the first 26 bits are the network and the last 6 bits are hosts. 2^6 = 64 addresses per subnet, so subnets start at .0, .64, .128 and .192.",
          "77 falls in the block starting at 64, so the network address is 192.168.10.64 and the broadcast address is 192.168.10.127.",
          "Usable hosts run from 192.168.10.65 to 192.168.10.126, which is 64 − 2 = 62 hosts. The subnet mask is 255.255.255.192 and the wildcard mask is 0.0.0.63. The address is private, because 192.168.0.0/16 is reserved for private networks.",
        ],
      },
    ],
    method: {
      heading: "How subnetting works",
      formula: "network = IP AND mask    broadcast = network OR wildcard    usable hosts = 2^(32 − prefix) − 2",
      paragraphs: [
        "An IPv4 address is 32 bits. The prefix says how many of those bits identify the network. The mask has those bits set to 1, and the wildcard mask is its inverse.",
        "A bitwise AND of the address and the mask clears the host bits, giving the network address. Setting all host bits to 1 gives the broadcast address. The addresses in between are usable hosts.",
        "Two special cases: a /31 has two usable addresses for point-to-point links, and a /32 is a single host.",
      ],
    },
    useCases: [
      "Planning address ranges for office, home lab or cloud networks.",
      "Configuring routers, firewalls and access control lists (which often use wildcard masks).",
      "Studying for networking certifications such as CCNA or Network+.",
      "Troubleshooting why two devices can't reach each other.",
    ],
    tips: [
      "Don't assign the network or broadcast address to a device.",
      "Leave room to grow. A /24 (254 hosts) is common for small networks because it's easy to read and has spare space.",
      "Cloud providers often reserve extra addresses in each subnet, so you may get fewer usable hosts than the calculator shows.",
      "IP classes are historical. Modern networks use CIDR prefixes, so the class is for reference only.",
    ],
  },

  "binary-translator": {
    howTo: [
      "Choose Text to binary or Binary to text.",
      "Type or paste your input. For binary, use groups of 8 bits, with or without spaces.",
      "Read the translation underneath and copy it with one click.",
    ],
    examples: [
      {
        title: "Encoding and decoding",
        body: [
          "\"Hi\" becomes 01001000 01101001. H has the character code 72, which is 64 + 8 = 01001000 in binary. i is 105, which is 64 + 32 + 8 + 1 = 01101001.",
          "Decoding works in reverse: 01001000 01100101 01101100 01101100 01101111 reads \"Hello\".",
          "Letters outside basic English use more than one byte. \"é\" is encoded in UTF-8 as two bytes: 11000011 10101001.",
        ],
      },
      {
        title: "Reading a byte by hand",
        body: [
          "Take 01000011. The 1s sit in the 64 and 2 and 1 positions, so the value is 64 + 2 + 1 = 67, which is the code for capital C.",
        ],
      },
    ],
    method: {
      heading: "How text becomes binary",
      paragraphs: [
        "Computers store text as numbers. Each character is first turned into bytes using UTF-8, the standard encoding on the web. Each byte is a number from 0 to 255 written as 8 binary digits (bits).",
        "Each bit position is a power of two, from 128 on the left down to 1 on the right. Add the values of the positions that are 1 to get the number: 01001000 is 64 + 8 = 72.",
        "Plain English letters, digits and punctuation take one byte each. Accented letters take two, and most emoji take four.",
      ],
    },
    useCases: [
      "Learning how computers represent text in computer science classes.",
      "Solving puzzles, escape-room clues and geocaching challenges.",
      "Creating binary messages for gifts, posters or tattoos.",
      "Debugging encoding issues by seeing the exact bytes behind a character.",
    ],
    tips: [
      "Binary input must contain only 0s and 1s, and its total length must be a multiple of 8.",
      "Spaces between bytes are optional when decoding, but they make binary much easier to read.",
      "Uppercase and lowercase letters have different codes. A is 01000001 and a is 01100001.",
      "If decoding produces an error, a byte may be missing or mistyped, so the bytes no longer form valid UTF-8.",
    ],
  },
  "markdown-to-html": {
    howTo: [
      "Type or paste your Markdown into the left box. A sample is loaded so you can see how it works.",
      "Read the HTML in the right box. It updates as you type, so there is no convert button to press.",
      "Check the preview underneath to see how the HTML will look in a browser.",
      "Click Copy HTML and paste the result into your CMS, email template or source file.",
    ],
    examples: [
      {
        title: "Headings, emphasis, lists and links",
        body: [
          "The Markdown line '# Hello World' becomes <h1>Hello World</h1>. Each extra # lowers the level by one, so '## Title' becomes <h2>Title</h2>.",
          "The line 'This is **bold** and *italic* text.' becomes <p>This is <strong>bold</strong> and <em>italic</em> text.</p>. Double asterisks give strong text and single asterisks give emphasis.",
          "A list written as three lines starting with '- ' (Apples, Bananas, Cherries) becomes one <ul> element containing three <li> items. Lines starting with '1. ' and '2. ' become an <ol> with two <li> items.",
          "The text 'Visit [Example](https://example.com) and run \`npm start\`.' becomes <p>Visit <a href=\"https://example.com\">Example</a> and run <code>npm start</code>.</p>.",
        ],
      },
      {
        title: "Code blocks and raw HTML",
        body: [
          "A fenced block with js on the opening line and the code let a = 1 < 2; inside becomes <pre><code class=\"language-js\">let a = 1 &lt; 2;</code></pre>. The < is turned into &lt; so the browser shows it instead of reading it as a tag.",
          "Raw HTML is escaped in the same way. The input <script>x</script> **a** becomes <p>&lt;script&gt;x&lt;/script&gt; <strong>a</strong></p>, so a pasted script can never run in the preview.",
        ],
      },
    ],
    method: {
      heading: "How Markdown is converted to HTML",
      paragraphs: [
        "The converter works in two passes. First it reads the text line by line and decides which block each line belongs to: a heading, a list item, a quote, a code fence, a horizontal rule or a paragraph. Blank lines separate blocks, and consecutive plain lines are joined into one paragraph.",
        "Second, it processes the text inside each block. Code spans are set aside first so their contents are not changed. Then special characters (&, <, > and quotes) are escaped, and the patterns for images, links, bold and italic are replaced with their HTML tags.",
        "Escaping before formatting is what keeps the output safe. Anything that looks like HTML in your input is shown as text, and links with unusual protocols are replaced with #.",
      ],
      formula: "# text → <h1>  |  **text** → <strong>  |  *text* → <em>  |  [text](url) → <a href>  |  - item → <li>",
    },
    useCases: [
      "Turning a README or documentation draft into HTML for a web page.",
      "Preparing blog posts written in Markdown for a CMS that only accepts HTML.",
      "Building HTML email content from quickly written notes.",
      "Checking exactly which tags a piece of Markdown produces before publishing.",
    ],
    tips: [
      "Leave a blank line between a paragraph and the list or heading that follows it so each block is detected correctly.",
      "Put a space after the # in a heading and after the - in a list item. Without it the line stays plain text.",
      "Tables and footnotes are not supported. Write those parts as HTML directly.",
      "Because raw HTML is escaped, paste HTML into the HTML Viewer if you want to see it rendered.",
    ],
  },

  "morse-code-translator": {
    howTo: [
      "Type or paste your message into the Text box under Text to Morse code. The Morse code appears underneath as you type. Letters are separated by one space, and words are separated by a slash with a space on each side ( / ).",
      "Click Copy to copy the Morse code. Click Play sound to hear it as tones, and use the Speed slider to choose a pace from 5 to 40 words per minute (WPM). The boxes below show the number of characters and words, the length of the message in timing units, and how long playback will take.",
      "To decode, paste Morse code into the Morse code box under Morse code to text. Put a space between letters and a slash, a vertical bar, a line break or at least three spaces between words. The Send Morse result here to decode button copies the Morse output from the left side so you can check that a message decodes back to the original text.",
      "Use the International Morse code chart at the bottom of the tool to look up any letter, number or punctuation mark, and the prosigns listed under it.",
    ],
    examples: [
      {
        title: "HELLO WORLD",
        body: [
          "Each letter has its own pattern: H is ...., E is ., L is .-.., O is ---, W is .--, R is .-. and D is -... HELLO WORLD therefore becomes .... . .-.. .-.. --- / .-- --- .-. .-.. -..",
          "In timing units, with a dot as 1 unit, HELLO takes 49 units: H is 7, E is 1, each L is 9 and O is 11, plus four 3-unit gaps between the five letters. WORLD takes 55 units: W is 9, O is 11, R is 7, L is 9 and D is 7, plus four letter gaps. With the 7-unit gap between the two words, the whole message is 49 + 7 + 55 = 111 units.",
          "At 15 WPM one unit lasts 1.2 / 15 = 0.08 seconds, so playing HELLO WORLD takes 111 x 0.08 = 8.88 seconds.",
        ],
      },
      {
        title: "SOS",
        body: [
          "SOS is the best known Morse signal. S is ... and O is ---, so SOS is ... --- ...",
          "Each S is three dots with two 1-unit gaps, which is 5 units. O is three dashes with two 1-unit gaps, which is 11 units. With two 3-unit letter gaps, SOS lasts 5 + 3 + 11 + 3 + 5 = 27 units.",
          "At 15 WPM that is 27 x 0.08 = 2.16 seconds. At 10 WPM one unit lasts 0.12 seconds, so it takes 27 x 0.12 = 3.24 seconds. Sent without the gaps between the letters, the nine symbols ...---... are read as the single distress prosign <SOS>.",
        ],
      },
      {
        title: "Numbers and punctuation",
        body: [
          "Numbers always use five symbols: 1 is .----, 5 is ..... and 0 is -----. The message Meet at 5:30? becomes -- . . - / .- - / ..... ---... ...-- ----- ..--.., because the colon is ---... and the question mark is ..--..",
          "The slash inside a word is a character of its own (-..-.), not a word break. A/B is .- -..-. -... Decoding .- -..-. -... gives A/B back.",
          "An email address works too: @ is .--.-. and the full stop is .-.-.-, so email@example.com becomes . -- .- .. .-.. .--.-. . -..- .- -- .--. .-.. . .-.-.- -.-. --- --",
        ],
      },
      {
        title: "Decoding Morse with different separators",
        body: [
          "The decoder accepts several ways of writing Morse. .... . .-.. .-.. --- / .-- --- .-. .-.. -.., the same code with three spaces instead of the slash, and the same code with a vertical bar or a line break between the words all decode to HELLO WORLD.",
          "Look-alike symbols are normalized first: the bullets and long dashes in \u2022\u2022\u2022 \u2014\u2014\u2014 \u2022\u2022\u2022 decode to SOS.",
          "A group that is not a valid Morse character, such as ..--..x, is shown as \uFFFD and listed as unknown, so you can find the typing mistake.",
        ],
      },
    ],
    method: {
      heading: "How Morse code works",
      formula: "dot = 1 unit, dash = 3 units, gap inside a letter = 1, gap between letters = 3, gap between words = 7; unit (seconds) = 1.2 / WPM",
      paragraphs: [
        "Morse code represents each letter, number and punctuation mark as a short sequence of dots and dashes. Samuel Morse and Alfred Vail developed it in the 1830s and 1840s for the electric telegraph, and the International Morse code used today is the standard defined by the International Telecommunication Union (ITU-R M.1677-1). Morse code has no separate uppercase and lowercase letters, so this translator shows decoded text in capitals.",
        "Timing is measured in units, where one dot lasts 1 unit. A dash lasts 3 units. Inside a letter, the symbols are separated by 1 unit of silence. Letters are separated by 3 units, and words by 7 units. When Morse is written down, the silence between letters becomes a space and the silence between words becomes a slash or a longer gap.",
        "Speed is given in words per minute (WPM). The standard reference word PARIS contains 50 units when the 7-unit gap after it is counted, so one unit lasts 60 / (50 x WPM) = 1.2 / WPM seconds. At 20 WPM a unit is 0.06 seconds, and at 12 WPM it is 0.1 seconds. The tool uses this rule to work out the playback time of a message.",
        "Short patterns belong to common letters, which keeps messages short. E, the most common letter in English, is a single dot, and T is a single dash. Less common letters such as Q (--.-) and punctuation marks use longer patterns. Numbers always have exactly five symbols, starting with one to five dots for 1 to 5 and one to five dashes for 6 to 0.",
        "Prosigns are procedural signals sent as one character without letter gaps, such as AR (.-.-., end of message), SK (...-.-, end of contact) and SOS (...---...). Some prosigns share a pattern with a punctuation mark: AR is the same as +, BT (-...-) is the same as =, KN (-.--.) is the same as ( and AS (.-...) is the same as &. When a pattern matches a punctuation mark, the decoder shows the punctuation mark. The distress prosign ...---... is decoded as <SOS>.",
      ],
    },
    useCases: [
      "Learning Morse code for amateur (ham) radio, scouting badges or radio operator courses.",
      "Solving escape-room puzzles, scavenger hunts, geocaches and riddles that hide a message in dots and dashes.",
      "Designing jewelry, tattoos, bracelets and gifts that spell a name or date in Morse code.",
      "Checking that a Morse message copied from a puzzle or a recording decodes to sensible text.",
      "Listening to how a message sounds at different speeds before practising it with a key or a light.",
      "Teaching timing, patterns and codes in classrooms and STEM activities.",
    ],
    tips: [
      "When decoding, keep one space between letters. If letters run together, for example .... . becoming ..... , the decoder reads one different character: ..... is the number 5, not HE.",
      "Mark word breaks clearly with a slash, a vertical bar or a line break. Without them, HELLO WORLD is read as one long word.",
      "Morse code does not distinguish capital and small letters, so decoded text is always shown in capitals.",
      "Accented letters are sent as their plain letter: caf\u00e9 is sent as CAFE. Characters with no Morse code, such as emoji, are skipped and listed under the result.",
      "Count the symbols in a number carefully. Three dots is S, four dots is H and five dots is 5.",
      "Do not confuse the slash that separates words with the slash character -..-., which is part of the message.",
    ],
  },
};
