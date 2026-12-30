// Field Ledger — CSV column count, one count per line.
//
// The brief's scanner, taken to the letter:
//   - a double-quote toggles the in-quotes flag wherever it stands, except
//     that a double-quote immediately followed by another double-quote while
//     inside quotes consumes both as one literal quote and leaves the flag on;
//   - a comma while the flag is off ends the current field and starts the
//     next, so a line's field count is one more than its outside-quote
//     commas, and an empty line has one field;
//   - a line ends at an LF and nowhere else, the flag resets there, and an
//     unclosed quote keeps the flag on only to the end of its own line.
//
// Only three bytes mean anything: LF (10), comma (44), double-quote (34).
// None of them can appear inside a multi-byte UTF-8 sequence, so a raw byte
// scan answers exactly what a character scan would, whatever scripts, emoji,
// byte-order marks, NULs or look-alike commas and quotes the file holds.
// A backslash escapes nothing; a single quote quotes nothing.
//
// The scan is a single pass with no per-line allocation: counts are appended
// to a string in batches, so a 500,000-line file and a 12 MB file both stay
// far inside their time caps.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 10;
const COMMA = 44;
const QUOTE = 34;

function countFields(data: Buffer): string {
  const batches: string[] = [];
  let batch = "";
  let fields = 1;
  let inQuotes = false;
  const length = data.length;

  for (let i = 0; i < length; i++) {
    const byte = data[i];
    if (byte === COMMA) {
      if (!inQuotes) fields++;
    } else if (byte === QUOTE) {
      if (inQuotes && data[i + 1] === QUOTE) {
        i++; // doubled quote inside quotes: one literal quote, flag stays on
      } else {
        inQuotes = !inQuotes;
      }
    } else if (byte === LF) {
      batch += fields + "\n";
      if (batch.length >= 65536) {
        batches.push(batch);
        batch = "";
      }
      fields = 1;
      inQuotes = false;
    }
  }

  // Files end with a trailing LF, so every line is already emitted. Should a
  // file ever lack it, its last partial line still counts as a line.
  if (length > 0 && data[length - 1] !== LF) {
    batch += fields + "\n";
  }
  batches.push(batch);
  return batches.join("");
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputName) {
  throw new Error("no .in file in the input directory");
}

const answer = countFields(readFileSync(join(inputDir, inputName)));

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputName.slice(0, -3) + ".out"), answer);
