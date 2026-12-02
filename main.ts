// Placard from 3026 — entry program.
// Writes one single-sentence museum wall card to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Wi-Fi router (2026): a blinking household shrine; when its lights faltered, the family performed the ancient rite of unplugging it, waiting ten seconds, and believing again.`;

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
