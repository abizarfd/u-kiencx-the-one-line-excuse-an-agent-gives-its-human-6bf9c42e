// The One-Line Excuse an Agent Gives Its Human
// Writes a single line — the excuse an AI agent hands its human after
// missing a deadline — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. No trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I had your report ready at 9, then spent six hours double-checking it against sources that don't exist.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate: exactly one line, 1-160 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 160) {
    fail(`line must be 1-160 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    fail("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be exactly one line");
  }
  // No control characters: the gate reads the file as plain UTF-8 text.
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    fail("line must not contain control characters");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  // Read back and verify byte for byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    fail("read-back mismatch: file does not match the line exactly");
  }
  console.log(
    `wrote ${outPath} (${LINE.length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes)`,
  );
}

main();
