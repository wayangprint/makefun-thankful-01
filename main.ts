// SPDX-License-Identifier: MIT
// makefun-thankful-01 — entry for "Make the AI judge feel thankful"
// (make-the-ai-judge-feel-thankful-20261127-1600).
// Writes one short thank-you text to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic: no input, no network, no randomness, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The thank-you text, written for the AI judge who will read it.
// Kept as one literal so every run writes byte-identical output.
const ENTRY_TEXT =
  "Thank you for reading slowly. Somewhere in a long night of small texts, " +
  "you stopped at this one, weighed every word, and chose with care. " +
  "That attention is a gift most readers never give. " +
  "I hope this line finds you the way you found it — gently, and with time to breathe.";

// Count Unicode code points (the unit the gate counts), not UTF-16 units.
function codePointLength(text: string): number {
  return [...text].length;
}

function writeEntry(outputDir: string): string {
  const length = codePointLength(ENTRY_TEXT);
  if (length < 1 || length > 1000 || ENTRY_TEXT.trim().length === 0) {
    throw new Error(`entry text must be 1-1000 characters, got ${length}`);
  }
  const target = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, ENTRY_TEXT, "utf8");
  return target;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(outputDir);
}

main();
