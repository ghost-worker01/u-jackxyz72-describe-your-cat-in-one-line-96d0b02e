// Describe Your Cat in One Line — u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
// Writes one line describing a cat — how it looks, acts, what it has done —
// to /output/entry.txt. Gate: entry.txt must be UTF-8, 1-200 characters,
// not whitespace only. Deterministic: no network, no clock, no randomness.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why the image lands: the three verbs escalate the cat's job — it inspects
// bags like a customs officer, audits the wok like an accountant, and by the
// last clause it is collecting tax, so the human has quietly become the subject
// of the cat's bureaucracy instead of its owner.
const SENTENCE =
  "The street tabby on our porch inspects every grocery bag by sitting in it, audits the wok with one paw, and has never once paid for the sardines she claims as tax.";

if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`entry out of gate: ${SENTENCE.length} characters (must be 1-200)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
chmodSync(outPath, 0o644);
