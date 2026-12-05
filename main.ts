// The excuse you blurt out after wiping production.
// One line, written to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and printed to stdout. Deterministic: no randomness, clock, or network.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE = "I only dropped the replica — wait, the replica syncs BACK to prod?!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE + "\n", "utf8");
chmodSync(file, 0o644);
console.log(LINE);
