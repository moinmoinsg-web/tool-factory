import type { ToolGuide } from "./types";

export const converterGuides: Record<string, ToolGuide> = {
  "cm-to-inches": {
    howTo: [
      "Type a length in centimeters to see it in inches and in feet plus inches.",
      "Use the inches box to convert the other way, into centimeters, millimeters and meters.",
      "If you know a height in feet and inches, enter both in the feet + inches box to get centimeters.",
      "Check the quick reference table for common lengths such as 30 cm or 100 cm.",
    ],
    examples: [
      {
        title: "Converting a height both ways",
        body: [
          "A person is 170 cm tall. Dividing by 2.54 gives 170 ÷ 2.54 = 66.93 inches. Five feet is 60 inches, so that leaves 6.93 inches: about 5 ft 6.9 in.",
          "Going the other way, 5 ft 9 in is (5 × 12) + 9 = 69 inches, and 69 × 2.54 = 175.26 cm.",
          "A 15 cm ruler is 15 ÷ 2.54 = 5.91 inches long, just under 6 inches.",
        ],
      },
    ],
    method: {
      heading: "The centimeter to inch formula",
      formula: "inches = cm ÷ 2.54    cm = inches × 2.54",
      paragraphs: [
        "One inch is defined as exactly 2.54 centimeters, an international agreement in place since 1959. Because the factor is exact, the conversion has no rounding error beyond the decimals you choose to show.",
        "To get feet and inches, divide the total inches by 12. The whole number is feet and the remainder is inches.",
      ],
    },
    useCases: [
      "Converting heights for medical forms, ID documents or dating profiles.",
      "Checking clothing, shoe and bag sizes when shopping internationally.",
      "Reading furniture, TV and screen dimensions.",
      "Sewing, crafting and DIY projects where plans use a different unit.",
    ],
    tips: [
      "Don't write 5.9 feet when you mean 5 ft 9 in. 5.9 feet is 5 ft 10.8 in.",
      "For a fast estimate, multiply centimeters by 0.4. 50 cm is about 20 inches (the exact figure is 19.69).",
      "Screen sizes are measured diagonally, so a 65-inch TV is about 165 cm corner to corner, not wide.",
      "Round only at the end. Rounding each step can add up to noticeable errors on long measurements.",
    ],
  },

  "kg-to-lbs": {
    howTo: [
      "Type a weight in kilograms to see it in pounds and in pounds plus ounces.",
      "Use the pounds box to convert to kilograms, grams and stone.",
      "Read the formula under each result to see exactly how it was calculated.",
    ],
    examples: [
      {
        title: "Body weight and luggage",
        body: [
          "70 kg ÷ 0.45359237 = 154.32 lb. The 0.32 lb remainder times 16 is 5.18 oz, so 70 kg is 154 lb 5.2 oz.",
          "180 lb × 0.45359237 = 81.65 kg.",
          "An airline's 23 kg checked-bag limit is 23 ÷ 0.45359237 = 50.71 lb, which is why it is usually quoted as 50 lb.",
        ],
      },
      {
        title: "Converting a recipe and a gym plate",
        body: [
          "A recipe asks for 1.5 kg of flour. 1.5 ÷ 0.45359237 = 3.31 lb, or 3 lb 4.9 oz.",
          "A 20 kg barbell plate is 20 ÷ 0.45359237 = 44.09 lb. A 45 lb plate, common in US gyms, is 45 × 0.45359237 = 20.41 kg, so the two are close but not identical.",
        ],
      },
    ],
    method: {
      heading: "How kilograms and pounds convert",
      formula: "lb = kg ÷ 0.45359237    kg = lb × 0.45359237",
      paragraphs: [
        "The international avoirdupois pound is defined as exactly 0.45359237 kilograms. That makes 1 kg equal to about 2.20462 lb.",
        "A pound has 16 ounces and a stone has 14 pounds, so once you have pounds you can express a weight in either form.",
      ],
    },
    useCases: [
      "Tracking body weight on scales or apps set to a different unit.",
      "Checking baggage limits for flights.",
      "Following gym programs and reading plate weights.",
      "Converting shipping weights and product specifications.",
    ],
    tips: [
      "For a mental estimate, double the kilograms and add 10%. 50 kg becomes 100 + 10 = 110 lb, close to the exact 110.23 lb.",
      "Decimal pounds are not pounds and ounces. 154.32 lb is 154 lb 5 oz, not 154 lb 32 oz.",
      "UK body weights are often quoted in stone. 11 stone is 154 lb, which is about 69.85 kg.",
      "In science and medicine, use kilograms throughout to avoid dosing or calculation mistakes.",
    ],
  },

  "km-to-miles": {
    howTo: [
      "Enter a distance in kilometers to see it in miles and feet.",
      "Use the miles box to convert miles to kilometers and meters.",
      "Use the formula shown with each result to double-check or to repeat the calculation by hand.",
    ],
    examples: [
      {
        title: "Race distances and road trips",
        body: [
          "A 10K race is 10 ÷ 1.609344 = 6.214 miles. A 5K is 3.107 miles.",
          "A marathon is 42.195 km, which is 42.195 ÷ 1.609344 = 26.219 miles. That is the familiar \"26.2 miles\".",
          "Going the other way, a 26.2-mile course is 26.2 × 1.609344 = 42.165 km.",
          "A speed limit of 100 km/h is about 62.1 mph, since the same factor applies to distance per hour.",
        ],
      },
      {
        title: "A cycling route",
        body: [
          "A 75 km bike ride is 75 ÷ 1.609344 = 46.60 miles.",
          "A 3-mile walk is 3 × 1.609344 = 4.83 km, or 4,828 meters.",
        ],
      },
    ],
    method: {
      heading: "The kilometer to mile formula",
      formula: "miles = km ÷ 1.609344    km = miles × 1.609344",
      paragraphs: [
        "The international mile is exactly 1,609.344 meters, so one kilometer is about 0.621371 miles. Dividing by 1.609344 and multiplying by 0.621371 give the same answer.",
        "One kilometer is also about 3,280.84 feet, which is useful for elevation and trail distances.",
      ],
    },
    useCases: [
      "Converting running, cycling and hiking distances.",
      "Reading road signs and car speedometers abroad.",
      "Planning trips with maps that use a different unit.",
      "Comparing fuel economy or travel distances in articles from other countries.",
    ],
    tips: [
      "Quick estimate: multiply kilometers by 0.6. 100 km is roughly 60 miles (exactly 62.14).",
      "Another trick uses Fibonacci numbers: 5 miles is about 8 km and 8 miles is about 13 km.",
      "Don't confuse statute miles with nautical miles. A nautical mile is 1.852 km and is used at sea and in aviation.",
      "Keep pace units consistent. A pace of 5:00 per km equals about 8:03 per mile.",
    ],
  },

  "celsius-to-fahrenheit": {
    howTo: [
      "Type a temperature in degrees Celsius to see it in Fahrenheit and Kelvin.",
      "Use the second box to convert Fahrenheit back to Celsius.",
      "Negative values work too, which is useful for freezer and winter temperatures.",
      "Check the quick reference table for common temperatures.",
    ],
    examples: [
      {
        title: "Weather, body and oven temperatures",
        body: [
          "A 25 °C day: 25 × 9 ÷ 5 = 45, then 45 + 32 = 77 °F.",
          "Normal body temperature of 37 °C: 37 × 1.8 + 32 = 98.6 °F.",
          "An oven set to 180 °C: 180 × 1.8 + 32 = 356 °F, which is why recipes often round it to 350 °F.",
          "−40 is the one temperature that is the same on both scales: −40 × 1.8 + 32 = −40.",
        ],
      },
      {
        title: "Kelvin for science class",
        body: [
          "Room temperature of 20 °C is 20 + 273.15 = 293.15 K, and 20 × 1.8 + 32 = 68 °F.",
        ],
      },
    ],
    method: {
      heading: "The Celsius to Fahrenheit formula",
      formula: "°F = °C × 9/5 + 32    K = °C + 273.15",
      paragraphs: [
        "Water freezes at 0 °C (32 °F) and boils at 100 °C (212 °F) at sea level. The Celsius range of 100 degrees covers 180 Fahrenheit degrees, so each Celsius degree equals 1.8 Fahrenheit degrees.",
        "Multiply by 1.8 to scale the size of the degree, then add 32 to shift the starting point. Kelvin uses Celsius-sized degrees but starts at absolute zero, so you add 273.15.",
      ],
    },
    useCases: [
      "Understanding weather forecasts while travelling.",
      "Converting oven temperatures in recipes.",
      "Reading a thermometer in a different unit when someone is unwell.",
      "Science homework that needs Kelvin.",
    ],
    tips: [
      "Do the multiplication before adding 32. Adding first gives a wrong answer.",
      "Quick estimate: double the Celsius figure and add 30. 20 °C becomes 70 °F (the exact value is 68 °F).",
      "A temperature change converts without the 32. A rise of 10 °C is a rise of 18 °F.",
      "Kelvin is written without the degree sign: 300 K, not 300 °K.",
    ],
  },

  "fahrenheit-to-celsius": {
    howTo: [
      "Type a temperature in degrees Fahrenheit.",
      "Read the result in degrees Celsius and in Kelvin, with the formula shown.",
      "Use the quick reference table for common temperatures such as freezing, room temperature and baking.",
    ],
    examples: [
      {
        title: "Room, body and oven temperatures",
        body: [
          "A room at 72 °F: 72 − 32 = 40, and 40 × 5 ÷ 9 = 22.2 °C.",
          "A body temperature of 98.6 °F: 98.6 − 32 = 66.6, and 66.6 × 5 ÷ 9 = 37 °C.",
          "A recipe that says 350 °F: 350 − 32 = 318, and 318 × 5 ÷ 9 = 176.7 °C, usually rounded to 175 or 180 °C.",
          "32 °F is exactly 0 °C, the freezing point of water.",
        ],
      },
      {
        title: "Freezer and fever thresholds",
        body: [
          "A freezer at 0 °F: (0 − 32) × 5 ÷ 9 = −17.8 °C.",
          "A fever threshold of 100.4 °F: (100.4 − 32) × 5 ÷ 9 = 38 °C.",
        ],
      },
    ],
    method: {
      heading: "The Fahrenheit to Celsius formula",
      formula: "°C = (°F − 32) × 5/9",
      paragraphs: [
        "First remove the 32-degree offset, because the Fahrenheit scale puts the freezing point of water at 32 rather than 0. Then multiply by 5/9 (about 0.5556), because a Fahrenheit degree is smaller than a Celsius degree.",
        "To get Kelvin, add 273.15 to the Celsius result.",
      ],
    },
    useCases: [
      "Converting American recipes and oven settings.",
      "Reading US weather reports and thermostat settings.",
      "Checking fever thresholds on a Fahrenheit thermometer.",
      "Converting temperatures in lab notes or product specifications.",
    ],
    tips: [
      "Subtract 32 before multiplying. Multiplying first is the most common mistake.",
      "Quick estimate: subtract 30 and halve. 80 °F becomes 25 °C (the exact value is 26.7 °C).",
      "For a temperature difference, skip the 32: a change of 9 °F is a change of 5 °C.",
      "Fan (convection) ovens are often set about 20 °C (around 25 °F) lower than recipe temperatures. Follow your oven's guidance.",
    ],
  },

  "acres-to-square-feet": {
    howTo: [
      "Enter an area in acres to see it in square feet, square meters, hectares and square yards.",
      "Use the square feet box to convert a lot or floor area back to acres.",
      "Check the quick reference table for common lot sizes like a quarter or half acre.",
    ],
    examples: [
      {
        title: "Lot sizes",
        body: [
          "A quarter-acre lot is 0.25 × 43,560 = 10,890 square feet. That equals about 1,011.71 square meters, or 0.1012 hectares.",
          "A 5,000 sq ft city lot is 5,000 ÷ 43,560 = 0.1148 acres, a little over a tenth of an acre.",
          "One full acre is 43,560 sq ft. A square acre would be about 208.7 feet on each side.",
        ],
      },
      {
        title: "A farm plot",
        body: [
          "A 2.5-acre plot is 2.5 × 43,560 = 108,900 sq ft, which is about 1.0117 hectares (just over one hectare).",
        ],
      },
    ],
    method: {
      heading: "How acres convert to square feet",
      formula: "sq ft = acres × 43,560    acres = sq ft ÷ 43,560",
      paragraphs: [
        "An acre is defined as 43,560 square feet. Historically it was the area of a strip one furlong (660 ft) long and one chain (66 ft) wide: 660 × 66 = 43,560.",
        "Square meters come from the exact factor 1 sq ft = 0.09290304 m², and a hectare is 10,000 m², so one acre is about 0.4047 hectares. A square yard is 9 square feet.",
      ],
    },
    useCases: [
      "Comparing property listings that quote lot sizes in different units.",
      "Estimating lawn seed, fertilizer or sod coverage.",
      "Planning garden beds, fencing and farm plots.",
      "Converting land areas between US and metric documents.",
    ],
    tips: [
      "Area is not length. An acre has no fixed shape, so you cannot turn acres into a frontage width without knowing the depth.",
      "Square feet and feet squared are the same thing, but \"10 feet square\" means a 10 × 10 ft area (100 sq ft).",
      "Listing figures are often rounded. Use a survey for anything legal or financial.",
      "Product coverage (for example \"covers 5,000 sq ft\") is usually per application, so check how many passes you need.",
    ],
  },

  "pounds-to-ounces": {
    howTo: [
      "Enter a weight in pounds to see it in ounces and grams.",
      "Use the ounces box to convert to pounds, including a pounds-plus-ounces form.",
      "Use the quick reference table for common weights.",
    ],
    examples: [
      {
        title: "Kitchen and parcel weights",
        body: [
          "2.75 lb × 16 = 44 oz. In grams, 2.75 × 453.59237 = 1,247.38 g.",
          "A 50 oz package is 50 ÷ 16 = 3.125 lb. The 0.125 lb remainder is 0.125 × 16 = 2 oz, so it is 3 lb 2 oz.",
          "A recipe calling for 1.5 lb of potatoes needs 24 oz.",
        ],
      },
      {
        title: "A newborn's weight",
        body: [
          "A baby weighing 7.4 lb: keep the 7 pounds, then 0.4 × 16 = 6.4 oz, so 7 lb 6.4 oz. In grams that is 7.4 × 453.59237 = 3,356.6 g.",
          "Going the other way, 8 lb 3 oz is (8 × 16) + 3 = 131 oz, which is 131 ÷ 16 = 8.1875 lb.",
        ],
      },
    ],
    method: {
      heading: "How pounds and ounces convert",
      formula: "oz = lb × 16    lb = oz ÷ 16",
      paragraphs: [
        "In the avoirdupois system used for everyday weights in the US and UK, one pound is exactly 16 ounces. One ounce is 28.349523125 grams and one pound is 453.59237 grams.",
        "To split decimal pounds into pounds and ounces, keep the whole number as pounds and multiply the decimal part by 16.",
      ],
    },
    useCases: [
      "Following recipes and reading food labels.",
      "Weighing parcels to estimate postage.",
      "Recording a newborn baby's weight.",
      "Portioning meat, cheese and produce.",
    ],
    tips: [
      "Weight ounces and fluid ounces are different. A fluid ounce measures volume, so 8 fl oz of flour does not weigh 8 oz.",
      "Troy ounces (used for gold and silver) weigh about 31.1 g, more than a regular 28.35 g ounce.",
      "3.5 lb is 3 lb 8 oz, not 3 lb 5 oz. Always multiply the decimal part by 16.",
      "Kitchen scales are often accurate only to a few grams, so do not over-round small amounts.",
    ],
  },

  "mm-to-inches": {
    howTo: [
      "Type a length in millimeters in the millimeters box. The converter shows decimal inches, the same length as feet plus inches, the nearest 1/64 inch, and centimeters.",
      "To convert the other way, type decimal inches in the inches box. You get millimeters and centimeters. Fractions should be entered as decimals: 1/4 inch is 0.25, and 3/8 inch is 0.375.",
      "If the measurement is given as feet and inches, use the feet and inches box. Enter the feet and the leftover inches separately, and the converter adds them before multiplying by 25.4.",
      "Use the inch-fraction table for hardware sizes such as 1/8, 1/4 and 1/2 inch, and the quick reference table for common millimeter sizes and their nearest 1/64 inch.",
      "Read the formula under each result if you want to repeat the conversion by hand or check a drawing.",
    ],
    examples: [
      {
        title: "Small parts: a phone, a bolt and a sheet",
        body: [
          "A phone is 8 mm thick. 8 ÷ 25.4 = 0.314961 inches. Multiplying by 64 gives 0.314961 × 64 = 20.1575, which rounds to 20. So the nearest 1/64 inch is 20/64, which reduces to 5/16 inch. In centimeters, 8 mm ÷ 10 = 0.8 cm.",
          "A 10 mm spacer: 10 ÷ 25.4 = 0.393701 inches. Then 0.393701 × 64 = 25.1968, which rounds to 25/64 inch. 10 mm is also exactly 1 cm.",
          "A 1 mm gap is 1 ÷ 25.4 = 0.039370 inches. That is nearest to 3/64 inch, because 0.039370 × 64 = 2.5197, which rounds to 3, and 3/64 inch is 0.046875 inches. The fraction is close, but not exact.",
          "Sheet metal marked 25 mm is 25 ÷ 25.4 = 0.984252 inches, nearest 63/64 inch, just under one inch. Exactly 25.4 mm is 1 inch.",
        ],
      },
      {
        title: "Longer lengths and the reverse conversion",
        body: [
          "A 100 mm ruler is 100 ÷ 25.4 = 3.937008 inches. Then 3.937008 × 64 = 251.9685, which rounds to 252/64. Dividing 252 and 64 by 4 gives 63/16, or 3 15/16 inches.",
          "A 500 mm board is 500 ÷ 25.4 = 19.685039 inches. There are 12 inches in a foot, so that is 1 ft 7.685039 in.",
          "One meter is 1,000 mm. 1,000 ÷ 25.4 = 39.370079 inches, which is 3 ft 3.370079 in.",
          "Going the other way, 1/4 inch = 0.25 × 25.4 = 6.35 mm, 1/2 inch = 12.7 mm, 3/4 inch = 19.05 mm, and 2 inches = 50.8 mm. A height of 5 ft 6 in is (5 × 12) + 6 = 66 inches, and 66 × 25.4 = 1,676.4 mm.",
        ],
      },
    ],
    method: {
      heading: "The millimeter to inch formula",
      formula: "inches = mm ÷ 25.4    mm = inches × 25.4    cm = mm ÷ 10",
      paragraphs: [
        "Since 1959 the international inch has been defined as exactly 25.4 millimeters. Dividing by 25.4 therefore converts millimeters to inches with no conversion error beyond the number of decimals you choose to display. Multiplying by 25.4 converts inches back to millimeters.",
        "One centimeter is 10 millimeters, so a millimeter value divided by 10 is the length in centimeters. Do not divide millimeters by 2.54: that factor is for centimeters, and it would make a millimeter result 10 times too big.",
        "To write the result in feet and inches, divide the decimal inches by 12. The whole number is feet, and what remains is inches. One foot is 12 × 25.4 = 304.8 mm.",
        "To find the nearest fraction of an inch, multiply the decimal inches by the denominator you want, usually 64, 32 or 16, round to the nearest whole number, and reduce the fraction. The converter uses 64ths, which is fine enough for most rulers and drill charts.",
      ],
    },
    useCases: [
      "Matching metric bolt, drill-bit and spacer sizes to inch hardware.",
      "Reading phone, watch, jewelry and eyeglass dimensions given in millimeters.",
      "Converting 3D-printing and CAD measurements exported in millimeters.",
      "Checking sheet, panel and board thickness on product specifications.",
      "Following sewing, craft or workshop plans that mix millimeters and inch fractions.",
    ],
    tips: [
      "Check the unit before you divide. Millimeters use 25.4; centimeters use 2.54. A result that is exactly 10 times too large usually means the wrong factor was used.",
      "Enter fractions as decimals in the inches box. Typing 1/4 is not a number; type 0.25 instead.",
      "A nearest fraction is an approximation. 10 mm is 0.393701 inches, while 25/64 inch is 0.390625 inches, a difference of about 0.003 inches.",
      "Do not treat feet-and-inches notation as a decimal. 5.6 ft is not 5 ft 6 in. 5 ft 6 in is 66 inches, while 5.6 ft is 67.2 inches.",
      "Round only the final displayed value. Rounding 25.4 to 25 early in a long conversion adds a noticeable error.",
    ],
  },

  "feet-to-meters": {
    howTo: [
      "Type a length in decimal feet in the feet box. The converter shows meters, centimeters, millimeters and yards, and each result includes the formula it used.",
      "If the measurement is given as feet and inches, use the feet and inches box. Enter the whole feet and the leftover inches separately. The converter divides the inches by 12, adds that to the feet, and then multiplies by 0.3048.",
      "To convert the other way, type meters in the meters box. You get decimal feet and the same length as feet plus inches.",
      "Use the quick reference tables for common foot values in meters and centimeters, and common meter values in decimal feet and feet plus inches.",
    ],
    examples: [
      {
        title: "A 6 foot person's height",
        body: [
          "6 ft × 0.3048 = 1.8288 m. In centimeters, 1.8288 × 100 = 182.88 cm.",
          "A height of 5 ft 9 in is 5 + 9 ÷ 12 = 5.75 ft. Then 5.75 × 0.3048 = 1.7526 m, or 175.26 cm.",
          "Going the other way, 1.8 m ÷ 0.3048 = 5.905512 ft. The leftover 0.905512 × 12 = 10.8661 in, so 1.8 m is 5 ft 10.8661 in.",
        ],
      },
      {
        title: "A room measured in feet",
        body: [
          "A room that is 12 ft long is 12 × 0.3048 = 3.6576 m.",
          "A 20 ft wall is 20 × 0.3048 = 6.096 m, which is 609.6 cm.",
          "100 ft is 100 × 0.3048 = 30.48 m. One mile is 5,280 ft, and 5,280 × 0.3048 = 1,609.344 m.",
        ],
      },
      {
        title: "Meters back to feet and inches",
        body: [
          "2 m ÷ 0.3048 = 6.561680 ft. The leftover 0.561680 × 12 = 6.7402 in, so 2 m is 6 ft 6.7402 in.",
          "1.5 m ÷ 0.3048 = 4.921260 ft, which is 4 ft 11.0551 in.",
          "10 m ÷ 0.3048 = 32.808399 ft, which is 32 ft 9.7008 in.",
        ],
      },
    ],
    method: {
      heading: "How feet and meters convert",
      formula: "m = ft × 0.3048    ft = m ÷ 0.3048",
      paragraphs: [
        "Since 1959 the international foot has been defined as exactly 0.3048 meters. That makes feet to meters a multiplication by 0.3048, and meters to feet a division by 0.3048.",
        "One foot is also exactly 30.48 centimeters and exactly 304.8 millimeters, because a meter is 100 centimeters and 1,000 millimeters.",
        "To turn feet and inches into decimal feet, divide the inches by 12 and add the result to the whole feet. 5 ft 6 in is 5 + 0.5 = 5.5 ft. Do not write 5 ft 6 in as 5.6 ft: 5.6 ft is 5 ft 7.2 in.",
        "To write decimal feet as feet and inches, keep the whole number as feet and multiply the decimal part by 12. For 3.280840 ft, the whole number is 3, and 0.280840 × 12 = 3.3701 in.",
        "The older US survey foot is 1200/3937 meters, about 0.3048006096 m. It differs from the international foot by about 2 parts per million. This converter uses the international foot.",
      ],
    },
    useCases: [
      "Converting a person's height between feet and inches and meters or centimeters.",
      "Reading room, ceiling and building dimensions on plans that mix feet and meters.",
      "Converting sports distances, such as track lengths, between feet and meters.",
      "Checking product sizes, furniture and shipping dimensions listed in different units.",
      "Turning land, fence or driveway lengths from feet into meters for metric documents.",
    ],
    tips: [
      "Multiply by 0.3048 to go from feet to meters. Dividing by 0.3048 goes the other way and makes a feet value about 3.28 times larger, not smaller.",
      "Feet and inches are not a decimal. 5.6 ft is not 5 ft 6 in. Convert the inches to a fraction of a foot first: 6 in is 0.5 ft.",
      "Inches left over from a meter conversion can be close to 12 because of rounding. If the leftover inches round to 12, add 1 to the feet and set the inches to 0.",
      "Do not use 0.3 as a shortcut for 0.3048 on long distances. On 100 ft, 0.3 gives 30 m instead of 30.48 m, an error of 0.48 m.",
      "Round only the final displayed value. Rounding 0.3048 to 0.30 early in a multi-step conversion adds a noticeable error.",
    ],
  },

  "grams-to-ounces": {
    howTo: [
      "Type a weight in grams in the grams box. The converter shows the weight in avoirdupois ounces, rounded to the nearest 1/16 ounce and the nearest 1/8 ounce, plus the same weight in kilograms and pounds. Each result includes the formula it used.",
      "To convert the other way, type ounces in the ounces box. You get grams back, along with kilograms, pounds and the ounces rounded to the nearest 1/16 ounce.",
      "Use the grams to ounces reference table for common gram values such as 1, 5, 10, 25, 28.35, 50, 100, 200, 250, 454, 500 and 1,000 g, and the ounces to grams table for 1/4, 1/2, 1, 2, 4, 8 and 16 oz.",
      "All ounces on this page are avoirdupois ounces of weight. They are not troy ounces and not fluid ounces.",
    ],
    examples: [
      {
        title: "A recipe amount of butter",
        body: [
          "A recipe lists 250 g of butter and your kitchen scale reads ounces. 250 \u00f7 28.349523125 = 8.8185 oz.",
          "To the nearest 1/16 ounce, 8.8185 \u00d7 16 = 141.096, which rounds to 141 sixteenths, or 8 13/16 oz. To the nearest 1/8 ounce it is 8 7/8 oz.",
          "In pounds, 8.8185 \u00f7 16 = 0.5512 lb. In kilograms, 250 \u00f7 1,000 = 0.25 kg.",
        ],
      },
      {
        title: "A 500 g bag and a 1 kg bag",
        body: [
          "500 g \u00f7 28.349523125 = 17.6370 oz, which is 17 5/8 oz to the nearest 1/16 ounce. In pounds, 17.6370 \u00f7 16 = 1.1023 lb.",
          "1,000 g \u00f7 28.349523125 = 35.2740 oz, which is 35 1/4 oz to the nearest 1/16 ounce, or 2.2046 lb.",
          "A 454 g pack is close to one pound: 454 \u00f7 28.349523125 = 16.0144 oz. Exactly one pound is 453.59237 g, which is exactly 16 oz.",
        ],
      },
      {
        title: "Ounces back to grams",
        body: [
          "A US recipe calls for 4 oz of chocolate. 4 \u00d7 28.349523125 = 113.3981 g, about 113 g on a metric scale.",
          "8 oz, which is half a pound, is 8 \u00d7 28.349523125 = 226.7962 g.",
          "A quarter ounce is 0.25 \u00d7 28.349523125 = 7.0874 g, and half an ounce is 14.1748 g.",
        ],
      },
      {
        title: "Small amounts in grams",
        body: [
          "10 g \u00f7 28.349523125 = 0.3527 oz, which is 3/8 oz to the nearest 1/16 ounce.",
          "25 g \u00f7 28.349523125 = 0.8818 oz, which rounds to 7/8 oz.",
          "1 g \u00f7 28.349523125 = 0.0353 oz, which rounds to 1/16 oz. For very small weights, the decimal value is more useful than the fraction.",
        ],
      },
    ],
    method: {
      heading: "How grams and ounces convert",
      formula: "oz = g \u00f7 28.349523125    g = oz \u00d7 28.349523125",
      paragraphs: [
        "The avoirdupois ounce, the everyday ounce of weight used in the US and UK, is defined as exactly 28.349523125 grams. So grams to ounces is a division by 28.349523125, and ounces to grams is a multiplication by the same number.",
        "Sixteen avoirdupois ounces make one pound, so one pound is 16 \u00d7 28.349523125 = 453.59237 grams. To show pounds, the converter divides the ounces by 16. Kilograms come straight from grams: divide the grams by 1,000.",
        "To round to the nearest 1/16 ounce, multiply the decimal ounces by 16, round to the nearest whole number, and write that number over 16. For 3.5274 oz, 3.5274 \u00d7 16 = 56.438, which rounds to 56, and 56/16 reduces to 3 1/2 oz. The same steps with 8 give the nearest 1/8 ounce.",
        "For a quick mental estimate, divide grams by 28, or multiply ounces by 28. For 200 g, 200 \u00f7 28 = 7.14 oz, close to the exact 7.0548 oz. Using 30 instead gives a rougher answer: 200 \u00f7 30 = 6.67 oz.",
        "A troy ounce is a different unit. It weighs 31.1034768 grams and is used for gold, silver, platinum and other precious metals. That is about 2.754 grams, or 9.71%, more than an avoirdupois ounce, so one troy ounce is about 1.0971 avoirdupois ounces. A troy pound has 12 troy ounces, not 16. This converter always uses avoirdupois ounces.",
      ],
    },
    useCases: [
      "Following a metric recipe when your kitchen scale or measuring notes use ounces.",
      "Converting US recipe amounts in ounces into grams for a digital scale.",
      "Reading food labels and package sizes that list grams, and comparing them with ounces.",
      "Checking the weight of letters and small parcels in ounces when the scale shows grams.",
      "Portioning coffee, spices, baking ingredients and supplements sold by the gram.",
      "Turning nutrition or supplement amounts in grams into ounces, kilograms and pounds.",
    ],
    tips: [
      "Divide grams by 28.349523125 to get ounces. Multiplying grams by 28.349523125 gives a far too large number, because ounces are the bigger unit.",
      "Do not use the troy ounce of 31.1034768 g for food or postage. With the troy ounce, 100 g would look like 3.2151 oz instead of the correct 3.5274 oz.",
      "Fluid ounces are a volume, not a weight. 8 fl oz of water weighs about 8 oz, but 8 fl oz of flour weighs much less.",
      "Kitchen labels often round 28.349523125 g to 28 g or 28.35 g. Using 28 g makes one ounce look like 0.9877 oz, a small but growing error on larger amounts.",
      "Nearest fractions hide small differences. 1 g rounds to 1/16 oz, but it is really only about 0.0353 oz, so use decimals for small weights.",
      "Round only the final displayed value. Rounding 28.349523125 to 28 early in a multi-step conversion adds a noticeable error.",
    ],
  },

  "inches-to-feet": {
    howTo: [
      "Type a length in inches in the inches box. The converter shows decimal feet, the same length as whole feet plus leftover inches, and the length in yards and centimeters. Each result includes the formula it used.",
      "To convert the other way, type decimal feet in the feet box. You get inches back, along with feet plus inches, yards and centimeters. Decimal feet such as 1.5 and 5.25 both work.",
      "If the measurement is already written as feet and inches, use the feet and inches boxes. Enter the whole feet and the leftover inches separately to get the total inches and the decimal feet.",
      "Use the inches to feet reference table for common inch values such as 1, 6, 12, 18, 24, 30, 36, 48, 60, 72 and 120 inches, and the feet to inches table for 0.5, 1, 1.5, 2, 3, 5, 6 and 10 feet.",
    ],
    examples: [
      {
        title: "A 30 inch board",
        body: [
          "A board is 30 inches long and the plan asks for feet. 30 ÷ 12 = 2.5 feet.",
          "As feet and leftover inches, 30 ÷ 12 = 2 remainder 6, because 2 × 12 = 24 and 30 − 24 = 6. So 30 inches is 2 ft 6 in.",
          "In yards, 30 ÷ 36 = 0.833333 yd. In centimeters, 30 × 2.54 = 76.2 cm.",
        ],
      },
      {
        title: "A 100 inch length",
        body: [
          "100 inches ÷ 12 = 8.333333 feet.",
          "8 × 12 = 96, and 100 − 96 = 4, so 100 inches is 8 ft 4 in.",
          "In yards, 100 ÷ 36 = 2.777778 yd. In centimeters, 100 × 2.54 = 254 cm.",
        ],
      },
      {
        title: "Feet back to inches",
        body: [
          "A shelf is 5 feet long. 5 × 12 = 60 inches.",
          "A length of 1.5 feet is 1.5 × 12 = 18 inches. A length of 5.25 feet is 5.25 × 12 = 63 inches, which is 5 ft 3 in, because 0.25 × 12 = 3.",
          "Half a foot is 0.5 × 12 = 6 inches.",
        ],
      },
      {
        title: "Feet and inches to total inches",
        body: [
          "A doorway is 5 ft 6 in tall. (5 × 12) + 6 = 60 + 6 = 66 inches.",
          "As decimal feet, 66 ÷ 12 = 5.5 feet.",
          "A person who is 5 ft 10 in tall is (5 × 12) + 10 = 70 inches, which is 70 ÷ 12 = 5.833333 feet.",
        ],
      },
    ],
    method: {
      heading: "How inches and feet convert",
      formula: "ft = in ÷ 12    in = ft × 12",
      paragraphs: [
        "One foot is defined as exactly 12 inches. Dividing inches by 12 therefore converts inches to decimal feet, and multiplying feet by 12 converts feet back to inches. There is no rounding in the factor itself; any rounding comes only from how many decimals you choose to show.",
        "Decimal feet and feet-plus-inches are two ways to write the same length. To turn decimal feet into feet and inches, keep the whole feet and multiply the decimal part by 12. For 2.5 feet, the decimal part 0.5 × 12 = 6, so 2.5 feet is 2 ft 6 in. To turn feet and inches into decimal feet, divide the leftover inches by 12 and add that to the whole feet. For 2 ft 6 in, 6 ÷ 12 = 0.5, so the length is 2.5 feet.",
        "To split a total number of inches into feet and leftover inches, divide by 12 and use the remainder. The quotient's whole part is the feet, and what is left over is the inches. For 27 inches, 27 ÷ 12 = 2 remainder 3, so 27 inches is 2 ft 3 in, or 2.25 decimal feet.",
        "Yards and centimeters follow from the same inch. One yard is 3 feet, which is 36 inches, so yards = inches ÷ 36. One inch is exactly 2.54 centimeters, so centimeters = inches × 2.54. One foot is 12 × 2.54 = 30.48 centimeters.",
        "For a quick mental estimate, remember a few anchors: 6 inches is half a foot, 12 inches is 1 foot, 18 inches is 1.5 feet, 24 inches is 2 feet, and 36 inches is 3 feet, or 1 yard.",
      ],
    },
    useCases: [
      "Turning a tape-measure reading in inches into feet for a cut list, a room plan or a product listing.",
      "Converting a height or length written in feet into inches for a drawing that uses inches.",
      "Rewriting feet and inches, such as 5 ft 6 in, as total inches or as decimal feet.",
      "Checking furniture, lumber, fabric and trim lengths that mix inches and feet.",
      "Comparing a length in inches with the same length in yards or centimeters.",
      "Preparing measurements for area or material calculations that expect feet rather than inches.",
    ],
    tips: [
      "Divide inches by 12 to get feet. Multiplying inches by 12 makes the number larger, which is the opposite conversion.",
      "Do not read decimal feet as feet and inches. 5.5 feet is 5 ft 6 in, not 5 ft 5 in, because 0.5 × 12 = 6.",
      "When adding feet and inches, convert everything to inches first, or convert the inches to decimal feet first. Adding 5 ft and 6 in as 5.6 is wrong; 6 inches is 0.5 feet, so the length is 5.5 feet.",
      "Leftover inches should be less than 12. If a calculation leaves 12 or more inches, carry 12 inches over as 1 extra foot.",
      "Keep the unit clear when a length is written with a prime or quote mark. A single mark often means feet and a double mark means inches, so 5 ft 6 in can be written with a prime and a double prime, and it equals 66 inches.",
      "Round only the final displayed value. Rounding 1/12 to 0.08 early makes 30 inches look like 2.4 feet instead of 2.5 feet.",
    ],
  },
};
