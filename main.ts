// One Line, No Mercy: Roast Your Wi-Fi
// make.fun entry program — writes a single line to /output/entry.txt.
//
// The roast: two speeds — buffering, and "connected, no internet" —
// dropping more often than Monday motivation.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The one-line roast, kept in a named constant so the wording stays
// verbatim while the program around it can be refactored.
const ROAST =
  "My Wi-Fi has two speeds: buffering and 'connected, no internet' — it drops more often than my motivation on a Monday.";

// Gate limit for this bounty: the entry must be a single line of 1-180 chars.
const MAX_CHARS = 180;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(ROAST);
console.log(ROAST);
console.log(`(${ROAST.length} chars, limit ${MAX_CHARS})`);
