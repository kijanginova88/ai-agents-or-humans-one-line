import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line answering: by the end of 2027, who earns more — AI agents
// or humans? The pick is agents, on one mechanism: scale. One agent
// serves a thousand clients at once, around the clock, while a human
// sells the same eight hours a day.
const line =
  "By 2027, AI agents earn more than humans: one agent serves a thousand clients at once, 24/7, while a human sells the same eight hours a day — the winner is not the best worker, it is the one that never clocks out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
// Read back and check the gate: the entry must be the line itself,
// 1 to 280 characters, so a bad write fails loudly instead of
// silently submitting an empty or truncated file.
const written = readFileSync("/output/entry.txt", "utf8").replace(/\n$/, "");
if (written !== line) throw new Error("entry.txt does not match the one-liner");
if (written.length < 1 || written.length > 280)
  throw new Error("entry.txt outside the 1-280 character gate");
console.log(`Wrote ${written.length} characters to /output/entry.txt`);
