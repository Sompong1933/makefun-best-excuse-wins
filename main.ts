// Best Excuse Wins — make.fun entry
// Writes one short line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: a deadpan excuse where the smart fridge — not the worker —
// is the one holding the deadline hostage. The joke turns on a mundane
// appliance suddenly enforcing terms and conditions, which is specific,
// unexpected, and sayable out loud in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "My fridge updated itself at 3am and refused to release my laptop until I accepted its new terms and conditions.";

// Validate the bounty gate before writing anything: 1-140 chars,
// one line, one sentence, not only whitespace.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
const sentenceEnders = LINE.replace(/\.$/, "").match(/[.!?]/g);
if (sentenceEnders) {
  throw new Error("entry line must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
