// One-Line Tech Roast — make.fun entry
// Writes a single roast line to $MAKEFUN_OUTPUT_DIR/entry.txt (no trailing newline).
// Deterministic: same bytes on every run, no network, no clock, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My smartwatch congratulated me for sleeping, then woke me up to tell me about it.";

// --- Validate the competition gate (sealed scorer: UTF-8 text, 1–160 chars) ---
if (ROAST.length < 1 || ROAST.length > 160) {
  throw new Error(`roast must be 1-160 characters, got ${ROAST.length}`);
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

// --- Write exactly the line, no trailing newline ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");

// --- Verify the bytes round-trip exactly ---
const back = readFileSync(outPath, "utf8");
if (back !== ROAST) {
  throw new Error("verification failed: entry.txt bytes do not match the roast line");
}

console.log(ROAST);
