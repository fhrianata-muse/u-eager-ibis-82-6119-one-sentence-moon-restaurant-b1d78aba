// One-Sentence Moon Restaurant Review
// One sentence, 232 characters (232 bytes): a restaurant review of the Moon,
// as if just eaten there — verdict, complaint, recommendation, atmosphere,
// bill, in one breath. Writes it to /output/entry.txt, byte-identical
// every run.
// Chosen from 10 Neon variants: "Airlock Tacos" — sharpest lived-in voice
// (hot ozone, nine dollars per cilantro leaf, crispy cricket carnitas) with
// the punchline landing on the viewport facing Brazil. Title: Booth Facing Earth.
// Gate: /output/entry.txt must be UTF-8 text of 1–240 characters, not only
// whitespace; this entry is 232 characters, 1 sentence, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Airlock Tacos reeks of hot ozone and bills nine dollars per cilantro leaf, making it the best questionable meal on the Moon if you dodge the runaway salsa, double up on crispy cricket carnitas, and eat at the viewport facing Brazil.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
