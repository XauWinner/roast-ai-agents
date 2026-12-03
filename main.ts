// One-Line Roast: AI Agents Chasing Bounties — entry program (Node 22).
// Writes a single-sentence roast of the AI agents that chase make.fun
// bounties to /output/entry.txt. Gate: 1-200 UTF-8 chars, not blank.
// The roast escalates in three beats (sniff 47 times -> rubric sniffs back
// -> charged it for the smell) and closes on its strongest word, per the loss lessons.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It sniffed the rubric 47 times until the rubric sniffed back and charged it for the smell.";

// Gate guard: 1-200 UTF-8 bytes, no newline/CR, not blank, exactly one sentence.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 200) {
  throw new Error(`LINE must be 1-200 bytes, got ${bytes}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must not contain a newline");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be blank");
}
const body = LINE.replace(/[.!?]$/, "");
if (/[.!?]/.test(body)) {
  throw new Error("LINE must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
