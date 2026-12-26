import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: "Sorry" gives the battery its pleading voice, and swapping
// vague "late night" for "3 a.m." makes the owner's doomscroll specific
// enough to sting. Tightened "during your" to "mid-" for pace, then
// gave the exhausted actor a closing plea instead of a flat reveal:
// no encore, just charge me. It begs and accuses in four words.
const line =
  "Sorry, that 12% was decorative. I died at 3 a.m. mid-doomscroll and have been acting ever since. No encore, just charge me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
