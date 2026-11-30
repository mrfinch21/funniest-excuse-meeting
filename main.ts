import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse for Skipping a Meeting — one line, an excuse a person
// would really say, fresh and tight. The cat is the hero; the fridge is
// the stakes.
const excuse =
  "My cat just learned to open doors, so I have to stay home and guard the fridge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
