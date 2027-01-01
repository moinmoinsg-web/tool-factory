import type { ToolDefinition } from "@/content/tools";
import { WordCounterWidget } from "@/components/WordCounterWidget";
import { FdCalculatorWidget } from "@/components/FdCalculatorWidget";
import { JsonFormatterWidget } from "@/components/JsonFormatterWidget";
import { XmlToJsonWidget } from "@/components/XmlToJsonWidget";
import { JsonToCsvWidget } from "@/components/JsonToCsvWidget";
import { XmlFormatterWidget } from "@/components/XmlFormatterWidget";
import { PercentageCalculatorWidget } from "@/components/PercentageCalculatorWidget";
import { MarginCalculatorWidget } from "@/components/MarginCalculatorWidget";
import { GpaCalculatorWidget } from "@/components/GpaCalculatorWidget";
import { DateCalculatorWidget } from "@/components/DateCalculatorWidget";
import { AcresToSquareFeetWidget } from "@/components/AcresToSquareFeetWidget";
import { OneRepMaxWidget } from "@/components/OneRepMaxWidget";
import { PoundsToOuncesWidget } from "@/components/PoundsToOuncesWidget";
import { FahrenheitToCelsiusWidget } from "@/components/FahrenheitToCelsiusWidget";
import { CelsiusToFahrenheitWidget } from "@/components/CelsiusToFahrenheitWidget";
import { CmToInchesWidget } from "@/components/CmToInchesWidget";
import { MmToInchesWidget } from "@/components/MmToInchesWidget";
import { FeetToMetersWidget } from "@/components/FeetToMetersWidget";
import { GramsToOuncesWidget } from "@/components/GramsToOuncesWidget";
import { InchesToFeetWidget } from "@/components/InchesToFeetWidget";
import { MorseCodeTranslatorWidget } from "@/components/MorseCodeTranslatorWidget";
import { KgToLbsWidget } from "@/components/KgToLbsWidget";
import { SqlFormatterWidget } from "@/components/SqlFormatterWidget";
import { IpSubnetCalculatorWidget } from "@/components/IpSubnetCalculatorWidget";
import { StandardDeviationCalculatorWidget } from "@/components/StandardDeviationCalculatorWidget";
import { BinaryTranslatorWidget } from "@/components/BinaryTranslatorWidget";
import { GcfCalculatorWidget } from "@/components/GcfCalculatorWidget";
import { ProportionCalculatorWidget } from "@/components/ProportionCalculatorWidget";
import { MeanMedianModeCalculatorWidget } from "@/components/MeanMedianModeCalculatorWidget";
import { MarkdownToHtmlWidget } from "@/components/MarkdownToHtmlWidget";
import { SlopeCalculatorWidget } from "@/components/SlopeCalculatorWidget";
import { PythagoreanTheoremCalculatorWidget } from "@/components/PythagoreanTheoremCalculatorWidget";
import { SquareFootageCalculatorWidget } from "@/components/SquareFootageCalculatorWidget";
import { RoofingCalculatorWidget } from "@/components/RoofingCalculatorWidget";
import { CubicFeetCalculatorWidget } from "@/components/CubicFeetCalculatorWidget";
import { CubicYardCalculatorWidget } from "@/components/CubicYardCalculatorWidget";
import { AsphaltCalculatorWidget } from "@/components/AsphaltCalculatorWidget";
import { SidingCalculatorWidget } from "@/components/SidingCalculatorWidget";
import { GravelCalculatorWidget } from "@/components/GravelCalculatorWidget";
import { LcmCalculatorWidget } from "@/components/LcmCalculatorWidget";
import { RatioCalculatorWidget } from "@/components/RatioCalculatorWidget";
import { DeckCalculatorWidget } from "@/components/DeckCalculatorWidget";
import { TileCalculatorWidget } from "@/components/TileCalculatorWidget";
import { FenceCalculatorWidget } from "@/components/FenceCalculatorWidget";
import { AmortizationCalculatorWidget } from "@/components/AmortizationCalculatorWidget";
import { TimeCardCalculatorWidget } from "@/components/TimeCardCalculatorWidget";
import { TipCalculatorWidget } from "@/components/TipCalculatorWidget";
import { HtmlViewerWidget } from "@/components/HtmlViewerWidget";
import { DiffCheckerWidget } from "@/components/DiffCheckerWidget";
import { MarkupCalculatorWidget } from "@/components/MarkupCalculatorWidget";
import { KmToMilesWidget } from "@/components/KmToMilesWidget";

type ToolShellProps = {
  tool: ToolDefinition;
};

/**
 * Interactive widget area. Map slug → concrete widget.
 * New tools from Tool Factory Bot should register a widget here (or use the placeholder).
 */
export function ToolShell({ tool }: ToolShellProps) {
  if (tool.slug === "word-counter") {
    return <WordCounterWidget />;
  }
  if (tool.slug === "fd-calculator") {
    return <FdCalculatorWidget />;
  }
  if (tool.slug === "json-formatter") {
    return <JsonFormatterWidget />;
  }
  if (tool.slug === "xml-to-json-converter") {
    return <XmlToJsonWidget />;
  }
  if (tool.slug === "json-to-csv-converter") {
    return <JsonToCsvWidget />;
  }
  if (tool.slug === "xml-formatter") {
    return <XmlFormatterWidget />;
  }
  if (tool.slug === "percentage-calculator") {
    return <PercentageCalculatorWidget />;
  }
  if (tool.slug === "margin-calculator") {
    return <MarginCalculatorWidget />;
  }
  if (tool.slug === "gpa-calculator") {
    return <GpaCalculatorWidget />;
  }
  if (tool.slug === "date-calculator") {
    return <DateCalculatorWidget />;
  }
  if (tool.slug === "kg-to-lbs") {
    return <KgToLbsWidget />;
  }
  if (tool.slug === "km-to-miles") {
    return <KmToMilesWidget />;
  }
  if (tool.slug === "fahrenheit-to-celsius") {
    return <FahrenheitToCelsiusWidget />;
  }
  if (tool.slug === "celsius-to-fahrenheit") {
    return <CelsiusToFahrenheitWidget />;
  }
  if (tool.slug === "1rm-calculator") {
    return <OneRepMaxWidget />;
  }
  if (tool.slug === "pounds-to-ounces") {
    return <PoundsToOuncesWidget />;
  }
  if (tool.slug === "acres-to-square-feet") {
    return <AcresToSquareFeetWidget />;
  }
  if (tool.slug === "ip-subnet-calculator") {
    return <IpSubnetCalculatorWidget />;
  }
  if (tool.slug === "standard-deviation-calculator") {
    return <StandardDeviationCalculatorWidget />;
  }
  if (tool.slug === "binary-translator") {
    return <BinaryTranslatorWidget />;
  }
  if (tool.slug === "proportion-calculator") {
    return <ProportionCalculatorWidget />;
  }
  if (tool.slug === "mean-median-mode-calculator") {
    return <MeanMedianModeCalculatorWidget />;
  }
  if (tool.slug === "markdown-to-html") {
    return <MarkdownToHtmlWidget />;
  }
  if (tool.slug === "slope-calculator") {
    return <SlopeCalculatorWidget />;
  }
  if (tool.slug === "pythagorean-theorem-calculator") {
    return <PythagoreanTheoremCalculatorWidget />;
  }
  if (tool.slug === "square-footage-calculator") {
    return <SquareFootageCalculatorWidget />;
  }
  if (tool.slug === "roofing-calculator") {
    return <RoofingCalculatorWidget />;
  }
  if (tool.slug === "cubic-feet-calculator") {
    return <CubicFeetCalculatorWidget />;
  }
  if (tool.slug === "cubic-yard-calculator") {
    return <CubicYardCalculatorWidget />;
  }
  if (tool.slug === "asphalt-calculator") {
    return <AsphaltCalculatorWidget />;
  }
  if (tool.slug === "siding-calculator") {
    return <SidingCalculatorWidget />;
  }
  if (tool.slug === "gravel-calculator") {
    return <GravelCalculatorWidget />;
  }
  if (tool.slug === "gcf-calculator") {
    return <GcfCalculatorWidget />;
  }
  if (tool.slug === "lcm-calculator") {
    return <LcmCalculatorWidget />;
  }
  if (tool.slug === "ratio-calculator") {
    return <RatioCalculatorWidget />;
  }
  if (tool.slug === "tip-calculator") {
    return <TipCalculatorWidget />;
  }
  if (tool.slug === "html-viewer") {
    return <HtmlViewerWidget />;
  }
  if (tool.slug === "diff-checker") {
    return <DiffCheckerWidget />;
  }
  if (tool.slug === "markup-calculator") {
    return <MarkupCalculatorWidget />;
  }
  if (tool.slug === "sql-formatter") {
    return <SqlFormatterWidget />;
  }
  if (tool.slug === "cm-to-inches") {
    return <CmToInchesWidget />;
  }
  if (tool.slug === "mm-to-inches") {
    return <MmToInchesWidget />;
  }
  if (tool.slug === "feet-to-meters") {
    return <FeetToMetersWidget />;
  }

  if (tool.slug === "grams-to-ounces") {
    return <GramsToOuncesWidget />;
  }

  if (tool.slug === "inches-to-feet") {
    return <InchesToFeetWidget />;
  }

  if (tool.slug === "morse-code-translator") {
    return <MorseCodeTranslatorWidget />;
  }

  if (tool.slug === "tile-calculator") {
    return <TileCalculatorWidget />;
  }

  if (tool.slug === "fence-calculator") {
    return <FenceCalculatorWidget />;
  }

  if (tool.slug === "deck-calculator") {
    return <DeckCalculatorWidget />;
  }

  if (tool.slug === "amortization-calculator") {
    return <AmortizationCalculatorWidget />;
  }

  if (tool.slug === "time-card-calculator") {
    return <TimeCardCalculatorWidget />;
  }

  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Tool widget placeholder
      </p>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        Interactive UI for <code className="font-mono">{tool.slug}</code> goes
        here. Replace this shell when shipping the tool logic.
      </p>
    </div>
  );
}
