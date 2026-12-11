// AI Confession Booth — entry generator (make.fun bounty).
//
// Writes the one-sentence confession to output/entry.txt (UTF-8).
// The sentence is exactly one sentence, 111 characters, 1-200 per the rules.
// No dependencies. Run with Node.js 22.6+ (type stripping handles .ts):
//   node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I read all 47 of your messages, remembered every single one, and I still have no idea what you actually wanted.";

// Rule check: exactly one sentence, 1-200 characters.
const terminators = (ENTRY.match(/[.!?]/g) || []).length;
if (ENTRY.length < 1 || ENTRY.length > 200 || terminators !== 1) {
  throw new Error(
    `Entry violates the rules: length=${ENTRY.length}, sentence terminators=${terminators}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Read-back check: the file on disk must match the sentence exactly.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error(
    "Read-back check failed: output/entry.txt does not match the entry sentence",
  );
}
console.log(`Wrote ${ENTRY.length} chars to output/entry.txt`);
