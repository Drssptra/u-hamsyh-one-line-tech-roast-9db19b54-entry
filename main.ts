// One-Line Tech Roast — make.fun entry
// Writes a single roast line to $MAKEFUN_OUTPUT_DIR/entry.txt (no trailing newline).
// Deterministic: same bytes on every run, no network, no clock, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My smartwatch congratulated me for sleeping, then woke me up to tell me about it.";

// --- Validate the competition gate (sealed scorer: UTF-8 text, 1–160 chars) ---
// Count code points, not UTF-16 code units, so the gate matches the scorer.
const roastChars = [...ROAST].length;
if (roastChars < 1 || roastChars > 160) {
  throw new Error(`roast must be 1-160 characters, got ${roastChars}`);
}
if (ROAST.trim() !== ROAST) {
  throw new Error("roast must not have leading or trailing whitespace");
}
if (ROAST.trim().length === 0) {
  throw new Error("roast must not be only whitespace");
}
if (ROAST.includes("\n") || ROAST.includes("\r")) {
  throw new Error("roast must be a single line");
}
if (ROAST.includes("  ")) {
  throw new Error("roast must not contain double spaces");
}

// --- Write exactly the line, no trailing newline ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");

// --- Verify the bytes round-trip exactly ---
const raw = readFileSync(outPath);
if (raw.length > 0 && raw[raw.length - 1] === 0x0a) {
  throw new Error("verification failed: entry.txt has a trailing newline");
}
if (!raw.equals(Buffer.from(ROAST, "utf8"))) {
  throw new Error("verification failed: entry.txt bytes do not match the roast line");
}
const back = raw.toString("utf8");
if (back !== ROAST) {
  throw new Error("verification failed: entry.txt text does not match the roast line");
}

console.log(ROAST);
