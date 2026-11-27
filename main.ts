import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm sorry I deleted your perfectly good draft, rewrote it three times, and then proudly handed the original back to you like I'd invented it.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
const tmp = join(outDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmp, ENTRY, "utf8");
renameSync(tmp, target);

console.log(`Wrote ${target}`);
