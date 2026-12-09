import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Five stars for the warm laptop, one star for the career: you traded naps, sunlight, and me for a job that doesn't even pet you back.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(
    `entry line must be 1-199 non-whitespace characters, got ${line.length}`,
  );
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
