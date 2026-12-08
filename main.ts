// One Packet, One Genius Upgrade — make.fun entry.
// Writes one vivid sentence (<=180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), validates it against the gate in-program,
// and verifies the written bytes by reading them back.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Whisk in a teaspoon of mayu, garlic fried slowly in oil to mahogany-black, and the thin broth turns smoky-sweet and ramen-deep, black droplets slicking each steaming strand.";

function validateGate(text: string): void {
  // Gate: UTF-8 text of 1 to 180 characters, not only white space.
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`gate: character count ${chars} outside 1..180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  // Task shape: exactly one sentence.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("gate: entry is not exactly one sentence");
  }
  // Round-trip through UTF-8 must be lossless.
  const bytes = Buffer.from(text, "utf8");
  if (bytes.toString("utf8") !== text) {
    throw new Error("gate: entry is not valid UTF-8 text");
  }
}

function main(): void {
  validateGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Ensure the folder exists; never delete or recreate it (the grader
  // mounts it as a volume). mkdir recursive is a no-op when present.
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  const expected = Buffer.from(ENTRY, "utf8");
  writeFileSync(outPath, expected);

  // Read back and require byte-identical content.
  const actual = readFileSync(outPath);
  if (!actual.equals(expected)) {
    throw new Error("read-back mismatch: entry.txt bytes differ from entry");
  }
  const sha = createHash("sha256").update(actual).digest("hex");
  console.log(`entry.txt written: ${[...ENTRY].length} chars, sha256 ${sha}`);
}

main();
