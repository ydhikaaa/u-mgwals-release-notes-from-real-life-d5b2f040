// Release Notes From Real Life — make.fun bounty entry.
// Writes a single one-line changelog entry for real life to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v2.4.1: Fixed the 3 a.m. wake-up. It now arrives at 3:02 a.m. and brings the full list of everything you said in 2019. [BUG-0317]";

function selfCheck(text) {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside 1-160 gate`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

selfCheck(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must match the entry byte-for-byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry does not match expected content");
}
selfCheck(written);
