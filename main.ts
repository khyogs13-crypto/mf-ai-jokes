// Viral AI One-Line Jokes — make.fun entry.
// Writes one original one-line joke (<= 280 characters, a single line)
// to <output-dir>/entry.txt and exits 0. Fully deterministic:
// the same joke is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked an AI for a one-line joke, so it apologized for ten thousand drafts before picking the one least likely to offend a toaster.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
