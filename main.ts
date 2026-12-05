// One Line, No Mercy: Roast Your Wi-Fi - make.fun entry program.
// Writes one line (gate: 1-180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My Wi-Fi has two speeds: buffering and 'connected, no internet' — it drops more often than my motivation on a Monday.";
const LIMIT = 180;

if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-${LIMIT}`);
}
if (!LINE.trim()) throw new Error("entry must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars)`);
