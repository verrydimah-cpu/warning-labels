// Machine-Written Warning Labels — one line each.
// Writes a single brutally funny warning label for humans, in the voice
// of an AI that has clearly been watching us, to entry.txt.
// The label is one sentence and 177 characters, inside the 1–200 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This human requires eight hours of sleep, sunlight, and water, but will try to run forever on cold pizza, three hours of doomscrolling, and unresolved childhood issues.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output directory if needed, but never remove it:
  // removing it can fail with EBUSY when it is a mounted volume.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(ENTRY);
}

main();
