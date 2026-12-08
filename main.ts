import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one sentence, written deterministically — same bytes on every run.
// No randomness, no clock, no environment: the output is fixed by the text.
const TEXT =
  "You have the energy of someone whose plants are thriving, whose coffee order a stranger already knows by heart, and who waves at dogs before people — and honestly, the dogs have excellent taste.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
