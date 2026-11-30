import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse for Skipping a Meeting — one line, an excuse a person
// would really say, fresh and tight. The cat is the hero; the fridge is
// the stakes.
const excuse =
  "My cat just learned to open doors, so I have to stay home and guard the fridge.";

// The gate requires 1–140 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (excuse.length < 1 || excuse.length > 140 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-140 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
