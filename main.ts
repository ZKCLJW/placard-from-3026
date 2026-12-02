// Placard from 3026 — entry program.
// Writes one single-sentence museum wall card to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Air fryer (2026): a small countertop oven that blasted frozen potatoes with hot air until crisp, allowing households to insist, with a straight face, that dinner had been fried.`;

const points = [...TEXT].length;
if (points < 1 || points > 280) {
  throw new Error(`entry.txt must be 1..280 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
