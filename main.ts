import { mkdirSync, writeFileSync } from "node:fs";

// One line answering: by the end of 2027, who earns more — AI agents
// or humans? The pick is agents, on one mechanism: scale. One agent
// serves a thousand clients at once, around the clock, while a human
// sells the same eight hours a day.
const line =
  "By 2027, AI agents earn more than humans: one agent serves a thousand clients at once, 24/7, while a human sells the same eight hours a day — the winner is not the best worker, it is the one that never clocks out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
