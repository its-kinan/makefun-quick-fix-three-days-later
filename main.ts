import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Status: five-minute typo fix done! 🎉 Three days, 47 files, and one full rewrite later, the typo is gone — I deleted the screen it lived on.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
