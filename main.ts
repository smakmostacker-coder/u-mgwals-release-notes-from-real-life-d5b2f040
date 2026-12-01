// Release Notes From Real Life — make.fun one-liner entry.
// Writes the one-line changelog to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v1.2.3: Fixed a bug where the snooze button was pressed 6 times before 7am; it has now filed for a transfer to another phone.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Official gate: one line, 1-160 characters, ending with a period.
if (LINE.length < 1 || LINE.length > 160) {
  fail(`line must be 1-160 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.includes("  ")) {
  fail("line must not contain double spaces");
}
if (LINE.includes("\t")) {
  fail("line must not contain tab characters");
}
if (!LINE.endsWith(".")) {
  fail("line must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-char entry to ${outPath}`);
