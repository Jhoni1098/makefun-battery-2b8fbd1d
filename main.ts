import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: "Sorry" gives the battery its pleading voice, and swapping
// vague "late night" for "3 a.m." makes the owner's doomscroll specific
// enough to sting. The confession still lands in one breath, with the
// acting reveal as the last beat.
const line =
  "Sorry, that 12% was decorative. I died during your 3 a.m. doomscroll and have been acting ever since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
