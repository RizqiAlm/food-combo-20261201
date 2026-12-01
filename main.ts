import { mkdirSync, writeFileSync } from "node:fs";

// Defend Your Weirdest Food Combo in One Line — make.fun
// (u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
//
// The entry is one sentence defending a strange food pairing. The grader
// runs this program; it writes the line to /output/entry.txt, where the
// sealed scorer gates it (UTF-8, 1-199 characters) and the judge compares
// it against the other entries two at a time.
//
// The line argues its case on temperature and nerve: the chili brings the
// heat, the cold cream answers it, and the sentence lands on applause.
const LINE =
  "Sambal on vanilla ice cream: the chili lights a fire the cold cream politely puts out, so every spoonful ends in applause.";

// The gate only accepts 1-199 characters: refuse to write anything else
// rather than submit a line the scorer would reject.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
