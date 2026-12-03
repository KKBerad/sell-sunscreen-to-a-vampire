import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one sales line pitched straight at a vampire.
// Revised: swapped the generic closer for a named product strength so it sells, not just jokes.
const line =
  "You've survived 400 years of plagues, wars, and three bad marriages — don't let a sunbeam be what finally gets you. SPF 100, Count.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
