// Best Meal — one sentence, written to /output/entry.txt.
// The sentence: a trout caught by hand, grilled over a campfire.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The best meal I ever had was a trout I caught myself, grilled on a stick over a campfire, its skin crackling with salt, eaten with blackened fingers while the lake went dark around me.";

// The gate allows 1–200 characters. Fail loudly instead of shipping
// an over-long sentence the judge would never see.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`entry.txt must be 1-200 chars, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
