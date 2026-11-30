// The Funniest Excuse for Skipping a Meeting
// Writes a single-line excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, exactly one line, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, my Wi-Fi chose this exact meeting to reenact the fall of Rome — I'm on my phone, in a stairwell, losing the plot.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function checkGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("gate failed: line is blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: line must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate failed: ${chars} characters, must be 1-140`);
  }
}

checkGate(LINE);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");
// Verify the write round-trips: what is on disk must be exactly the line
// plus its trailing newline, so a partial or altered write fails loudly.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE + "\n") {
  throw new Error("gate failed: written output does not match the line");
}
console.log(`wrote ${OUT_FILE} (${[...LINE].length} chars)`);
