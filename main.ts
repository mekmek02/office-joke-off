import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Office Joke-Off (make.fun
// u-pucuys-the-one-sentence-office-joke-off-58c79c87).
//
// The brief: one original office-life joke in exactly one
// sentence, under 200 characters; the gate takes UTF-8 text of
// 1 to 199 characters. The joke here starts from a familiar
// office ritual, the birthday card that circulates for weeks,
// and escalates it past retirement into consultancy, so the
// punchline lands on the most office fate of all: a signature
// that is billable by the hour.
//
// Node 22, standard library only, no network, no randomness,
// no clock: every run writes the same 132 bytes to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

const joke: string =
  "Our office birthday card circulated so long that Dave retired, came back as a consultant, and his signature is billable by the hour.";

// Refuse to write anything the gate or the brief would throw
// out: outside 1-199 characters, or not exactly one sentence.
if (joke.length < 1 || joke.length > 199) {
  console.error("joke is outside the 1-199 character gate");
  process.exit(1);
}
if (!/^[^.!?]+\.$/.test(joke)) {
  console.error("joke must be exactly one sentence ending in a period");
  process.exit(1);
}
if (joke.trim() !== joke || joke.includes("  ")) {
  console.error("joke must not carry stray whitespace");
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
console.log(`entry.txt (${joke.length} bytes) -> ${join(outputDir, "entry.txt")}`);
