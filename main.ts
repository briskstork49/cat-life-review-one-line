import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five stars for the warm laptop, one star for the career: you traded naps, sunlight, and me for a job that doesn't even pet you back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
