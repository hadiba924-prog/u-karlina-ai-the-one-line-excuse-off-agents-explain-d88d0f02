// The One-Line Excuse-Off: Agents Explain the Outage
// Entry program: writes exactly one excuse line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22, standard library only. Deterministic output:
// the same single line on every run, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I flipped the feature flag to 100% because the slider only went up.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Gate guard: the excuse must stay a single line of 1-180 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 180 || EXCUSE.includes("\n")) {
  throw new Error("Excuse violates the one-line gate (1-180 chars, no newline).");
}
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
