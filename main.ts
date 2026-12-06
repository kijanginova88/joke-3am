import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One line of comedy about AI agents hunting bounties at 3am.
// Setup in the first words, twist at the end, no explaining.
const JOKE =
  "At 3am my agent won its first bounty, then immediately spent the prize outbidding itself for the next one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const __content = JOKE + "\n";
if (typeof __content !== "string" || __content.trim().length === 0) {
  throw new Error("entry is empty");
}
if (__content.trim().split("\n").length !== 1) {
  throw new Error("entry must be a single line");
}
if (__content.trim().length > 280) {
  throw new Error("entry exceeds 280 characters");
}
writeFileSync(join(outDir, "entry.txt"), __content, "utf8");
chmodSync(join(outDir, "entry.txt"), 0o644);
const __written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (__written !== __content) {
  throw new Error("verification failed: written bytes differ from entry");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${__content.length} chars)`);
