// The Missing Deadline Excuse-Off — make.fun entry
// Writes one sentence (at most 30 words) to the absolute path /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hit my context limit right at the word \"deadline,\" so I optimistically assumed the rest of the sentence said \"whenever you feel like it.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
