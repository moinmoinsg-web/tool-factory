"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/** International Morse code (ITU-R M.1677-1). */
export const MORSE_CODE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..",
  J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
  S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....",
  "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--", "/": "-..-.",
  "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-",
  "+": ".-.-.", "-": "-....-", "_": "..--.-", '"': ".-..-.", "$": "...-..-", "@": ".--.-.",
};

/** Prosigns (procedural signals), written as two or more letters sent as one character. */
export const PROSIGNS: Record<string, string> = {
  SOS: "...---...",
  AR: ".-.-.",
  SK: "...-.-",
  BT: "-...-",
  KN: "-.--.",
  AS: ".-...",
  HH: "........",
  SN: "...-.",
};

const MORSE_TO_CHAR: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_CODE).map(([char, morse]) => [morse, char]),
);
const MORSE_TO_PROSIGN: Record<string, string> = Object.fromEntries(
  Object.entries(PROSIGNS)
    .filter(([, morse]) => !(morse in MORSE_TO_CHAR))
    .map(([name, morse]) => [morse, `<${name}>`]),
);

export type TextToMorseResult = { morse: string; skipped: string[] };

/** Converts text to Morse. Letters are separated by spaces and words by " / ". */
export function textToMorse(text: string): TextToMorseResult {
  const skipped: string[] = [];
  // Decompose accented letters (é -> e + accent) and drop the accent marks.
  const normalized = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  const lines = normalized
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
          const codes: string[] = [];
          for (const char of Array.from(word)) {
            const code = MORSE_CODE[char];
            if (code) codes.push(code);
            else if (!skipped.includes(char)) skipped.push(char);
          }
          return codes.join(" ");
        })
        .filter(Boolean)
        .join(" / "),
    )
    .filter(Boolean);
  return { morse: lines.join(" / "), skipped };
}

/** Normalizes common dot and dash look-alikes and word separators. */
export function normalizeMorse(input: string): string {
  return input
    .replace(/[\u2022\u00b7\u2219\u2024\u25cf\u25cb]/g, ".")
    .replace(/[\u2012\u2013\u2014\u2015\u2212_]/g, "-")
    .replace(/[|\u2502]/g, "/")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/\r?\n/g, " / ")
    .replace(/[ \t]{3,}/g, " / ")
    .replace(/\s+/g, " ")
    .trim();
}

export type MorseToTextResult = { text: string; unknown: string[] };

/** Converts Morse to text. Accepts spaces, "/", "|" or line breaks between words. */
export function morseToText(input: string): MorseToTextResult {
  const unknown: string[] = [];
  const normalized = normalizeMorse(input);
  if (normalized === "") return { text: "", unknown };
  const words = normalized
    .split(" / ")
    .map((word) =>
      word
        .split(" ")
        .filter(Boolean)
        .map((token) => {
          if (!/^[.-]+$/.test(token)) {
            if (!unknown.includes(token)) unknown.push(token);
            return "\uFFFD";
          }
          const char = MORSE_TO_CHAR[token] ?? MORSE_TO_PROSIGN[token];
          if (!char) {
            if (!unknown.includes(token)) unknown.push(token);
            return "\uFFFD";
          }
          return char;
        })
        .join(""),
    )
    .filter(Boolean);
  return { text: words.join(" "), unknown };
}

/** Length of a Morse message in timing units (dot = 1 unit). */
export function morseUnits(morse: string): number {
  let units = 0;
  const words = morse.split(" / ").filter(Boolean);
  words.forEach((word, wi) => {
    const letters = word.split(" ").filter(Boolean);
    letters.forEach((letter, li) => {
      Array.from(letter).forEach((symbol, si) => {
        units += symbol === "-" ? 3 : 1;
        if (si < letter.length - 1) units += 1;
      });
      if (li < letters.length - 1) units += 3;
    });
    if (wi < words.length - 1) units += 7;
  });
  return units;
}

const areaClass =
  "w-full rounded-lg border border-zinc-300 bg-white p-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";
const cardClass =
  "rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-5";
const buttonClass = "rounded-lg border border-zinc-300 px-3 py-1 text-xs dark:border-zinc-700";

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (key: string, value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };
  return { copied, copy };
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIGITS = "0123456789".split("");
const PUNCT = [".", ",", "?", "'", "!", "/", "(", ")", "&", ":", ";", "=", "+", "-", "_", '"', "$", "@"];

function Chart({ title, chars }: { title: string; chars: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
      <ul className="mt-2 grid grid-cols-3 gap-x-3 gap-y-1 text-sm sm:grid-cols-4 md:grid-cols-6">
        {chars.map((c) => (
          <li key={c} className="flex justify-between gap-2 rounded bg-zinc-100 px-2 py-1 dark:bg-zinc-900">
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">{c === " " ? "space" : c}</span>
            <span className="font-mono tracking-wider text-zinc-700 dark:text-zinc-300">{MORSE_CODE[c]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MorseCodeTranslatorWidget() {
  const [text, setText] = useState("Hello World");
  const [morse, setMorse] = useState("... --- ...");
  const [wpm, setWpm] = useState(15);
  const [playing, setPlaying] = useState(false);
  const { copied, copy } = useCopy();
  const audioRef = useRef<AudioContext | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  const encoded = useMemo(() => textToMorse(text), [text]);
  const decoded = useMemo(() => morseToText(morse), [morse]);

  const units = morseUnits(encoded.morse);
  const unitMs = 1200 / wpm;
  const seconds = (units * unitMs) / 1000;
  const letters = text.replace(/\s/g, "").length;
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  useEffect(() => () => stopRef.current?.(), []);

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  };

  const play = () => {
    stop();
    const morseText = encoded.morse;
    if (!morseText) return;
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = audioRef.current ?? new Ctx();
    audioRef.current = ctx;
    void ctx.resume();
    const unit = 1.2 / wpm;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 600;
    osc.connect(gain);
    let t = ctx.currentTime + 0.05;
    const tone = (len: number) => {
      gain.gain.setValueAtTime(0.25, t);
      gain.gain.setValueAtTime(0, t + len * unit);
      t += len * unit;
    };
    const wordsArr = morseText.split(" / ").filter(Boolean);
    wordsArr.forEach((word, wi) => {
      const ls = word.split(" ").filter(Boolean);
      ls.forEach((letter, li) => {
        const symbols = Array.from(letter);
        symbols.forEach((s, si) => {
          tone(s === "-" ? 3 : 1);
          if (si < symbols.length - 1) t += unit;
        });
        if (li < ls.length - 1) t += 3 * unit;
      });
      if (wi < wordsArr.length - 1) t += 7 * unit;
    });
    osc.start(ctx.currentTime);
    osc.stop(t + 0.05);
    const timer = window.setTimeout(() => {
      setPlaying(false);
      stopRef.current = null;
    }, (t - ctx.currentTime) * 1000 + 100);
    stopRef.current = () => {
      window.clearTimeout(timer);
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    };
    setPlaying(true);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className={cardClass}>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Text to Morse code</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Letters are separated by a space and words by a slash ( / ).
          </p>
          <label className="mt-3 block text-sm">
            Text
            <textarea
              className={areaClass + " mt-1"}
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label="Text to translate to Morse code"
            />
          </label>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span>Morse code</span>
            <button type="button" onClick={() => copy("enc", encoded.morse)} className={buttonClass}>
              {copied === "enc" ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea className={areaClass + " mt-1"} rows={4} readOnly value={encoded.morse} aria-label="Morse code result" />
          {encoded.skipped.length > 0 ? (
            <p className="mt-2 text-xs text-amber-700 dark:text-amber-400">
              Skipped characters without a Morse code: {encoded.skipped.join(" ")}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <button
              type="button"
              onClick={playing ? stop : play}
              disabled={!encoded.morse}
              className="rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900"
            >
              {playing ? "Stop" : "Play sound"}
            </button>
            <label className="flex items-center gap-2">
              Speed
              <input
                type="range"
                min={5}
                max={40}
                value={wpm}
                onChange={(e) => setWpm(Number(e.target.value))}
                aria-label="Playback speed in words per minute"
              />
              <span className="tabular-nums">{wpm} WPM</span>
            </label>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            {[
              ["Characters", String(letters)],
              ["Words", String(words)],
              ["Timing units", String(units)],
              ["Play time", `${seconds.toFixed(1)} s`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg bg-zinc-100 px-3 py-2 dark:bg-zinc-900">
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">{label}</dt>
                <dd className="font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={cardClass}>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Morse code to text</h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Separate letters with spaces and words with &quot; / &quot;, &quot;|&quot; or a line break. Dots such as &bull; and dashes such as &ndash; are accepted.
          </p>
          <label className="mt-3 block text-sm">
            Morse code
            <textarea
              className={areaClass + " mt-1"}
              rows={4}
              value={morse}
              onChange={(e) => setMorse(e.target.value)}
              aria-label="Morse code to translate to text"
            />
          </label>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span>Text</span>
            <button type="button" onClick={() => copy("dec", decoded.text)} className={buttonClass}>
              {copied === "dec" ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea className={areaClass + " mt-1"} rows={4} readOnly value={decoded.text} aria-label="Decoded text result" />
          {decoded.unknown.length > 0 ? (
            <p className="mt-2 text-xs text-amber-700 dark:text-amber-400">
              Unknown Morse groups (shown as �): {decoded.unknown.join("  ")}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass}
              onClick={() => {
                setMorse(encoded.morse);
              }}
            >
              Send Morse result here to decode
            </button>
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">International Morse code chart</h2>
        <div className="mt-3 space-y-4">
          <Chart title="Letters" chars={LETTERS} />
          <Chart title="Numbers" chars={DIGITS} />
          <Chart title="Punctuation" chars={PUNCT} />
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Prosigns (decoded in angle brackets)</h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm sm:grid-cols-4">
              {Object.entries(PROSIGNS).map(([name, code]) => (
                <li key={name} className="flex justify-between gap-2 rounded bg-zinc-100 px-2 py-1 dark:bg-zinc-900">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {name}
                    {name in MORSE_CODE || Object.values(MORSE_CODE).includes(code) ? "*" : ""}
                  </span>
                  <span className="font-mono tracking-wider text-zinc-700 dark:text-zinc-300">{code}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
              * These prosigns use the same pattern as a punctuation mark, so they are decoded as that mark.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
