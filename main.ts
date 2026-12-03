import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Line, Big Laugh — the funniest excuse for being late to work.
// One short line, straight-faced, with the blame landing on the wrong party.
const ENTRY =
  "My dog ate my car keys, then my backup keys, then looked at me like I was the unreliable one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 140 characters; refuse to write anything longer.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
