import { mkdirSync, writeFileSync } from "node:fs";

// The single line a phone battery says at 1% before the screen
// goes black.
const line =
  "Tell my charger I always loved it. Tell the 47 open tabs I regret nothing. And if I die before your alarm — that one is on you, hero.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
