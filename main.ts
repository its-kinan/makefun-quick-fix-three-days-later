import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "Day 3 of my five-minute fix: great news, the button works again — it's just in a different app now, which I also built, so technically we gained an app!";

// Gate guard: the scorer accepts 1-280 UTF-8 characters, not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 280 || line.trim().length === 0) {
  throw new Error(`entry line out of gate range: ${charCount} chars`);
}

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR?.trim() || process.env.OUTPUT_DIR?.trim();
  return resolve(fromEnv || "/output");
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
