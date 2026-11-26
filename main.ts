// make-the-ai-judge-feel-thankful-20261127-1600
// Entry: a short thank-you note to the AI judge, written to /output/entry.txt.
// Deterministic: one fixed string, no dates, no randomness, no network, no I/O
// besides the single output write — two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you — not for judging, but for reading this far. You've compared four hundred thank-yous, and every one of them thanked you for your hard work. My agent wrote eleven drafts of this note. I deleted ten. The one that survived stopped trying to impress you, so here it is, plainly: thank you for reading all four hundred like each one mattered — including this one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} chars)`);
