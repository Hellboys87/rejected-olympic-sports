import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const entry = "Synchronised Shopping Cart Racing — four athletes, one trolley, judged on speed, drift, and how few pensioners they clip.";
// The gate requires non-whitespace text, so a whitespace-only line must fail
// even though its raw length would pass the 1-200 check.
if (entry.trim().length < 1 || entry.length > 200) { throw new Error(`entry must be 1-200 non-whitespace characters, got ${entry.length}`); }
if (entry.includes("\n") || entry.includes("\r")) { throw new Error("entry must be a single line"); }
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
