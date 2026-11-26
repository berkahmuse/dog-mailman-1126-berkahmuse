import { mkdirSync, writeFileSync } from "node:fs";

// The Dog Reviews the Mailman — entry for @berkahmuse.
// One funny one-line review, written by a deterministic program:
// the same line, byte for byte, on every run. Gate: 1–200 UTF-8 chars,
// single line, no trailing newline — the file holds exactly the review.
const REVIEW =
  "Six years I've barked at the mailman and he still delivers to MY door every single day. Five stars \u2014 the only enemy who never gives up. Would chase again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
