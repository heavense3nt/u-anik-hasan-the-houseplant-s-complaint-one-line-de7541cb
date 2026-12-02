// The Houseplant's Complaint, One Line — entry #375
// Writes the single text the houseplant sends its owner after a week
// without water, to /output/entry.txt (one line, at most 20 words).

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "A week without water and my soil just filed for divorce. The cactus is my lawyer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
