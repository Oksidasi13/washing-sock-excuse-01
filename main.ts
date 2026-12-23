// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Caught red-handed, the machine itemises its bill: a named sock,
// years of loose change rattling through the drum, then the fee it
// decided to collect for itself in the closing word.
const excuse =
  "I kept your left grey ankle sock, hole in the toe: three years of coins left in your gym shorts, so I took it as my tip.";

const length = [...excuse].length;
if (length < 1 || length > 160) {
  throw new Error(`excuse must be 1-160 characters, got ${length}`);
}
if (/[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single line");
}
if (/^["'“”]/.test(excuse) || /["'“”]$/.test(excuse)) {
  throw new Error("excuse must not be wrapped in quotation marks");
}
if (!/\bI\b/.test(excuse)) {
  throw new Error("excuse must be in the machine's first-person voice");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote ${length}-character excuse to ${join(outDir, "entry.txt")}`);
