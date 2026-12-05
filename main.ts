// Indonesia in One Line — make.fun entry.
//
// Writes a single line (at most 280 characters) promoting Indonesia to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set. Stdlib only, no network, no side effects outside the
// output file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The winning line: one concrete morning scene in Ubud — coffee, mist
// over the rice terraces, temple bells — plus a direct nudge to book.
const LINE =
  "In Ubud, your morning coffee comes with mist over the rice terraces and temple bells in the distance — book the flight, the island is already waiting.";

// Gate: the line must be a single non-blank line of 1-280 characters.
// Returns the character count (code points, so multi-byte UTF-8 counts
// once per character, matching the scorer's character count).
function gateCheck(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`line must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("line must be a single line");
  }
  // Reject control characters (other than none here) that would make the
  // file invalid or surprising as plain UTF-8 text.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  // Round-trip through UTF-8 to prove the text is encodable as-is.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("line is not valid UTF-8 text");
  }
  return chars;
}

function main(): void {
  gateCheck(LINE);
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  // Never remove the output folder: only create it if missing and write
  // the file inside it.
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file is exactly the line, nothing more.
  writeFileSync(outPath, LINE, "utf8");
}

main();
