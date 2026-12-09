import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five stars for the warm laptop, one star for the career: you traded naps, sunlight, and me for a job that doesn't even pet you back.";

// The gate requires 1-199 characters of UTF-8 text, not only whitespace.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
