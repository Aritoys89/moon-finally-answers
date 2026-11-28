// The Moon Finally Answers Back — make.fun entry.
// Writes the Moon's single-line comeback to /output/entry.txt.
//
// The judge brief asks for one line, 1-240 characters, in the voice of
// the Moon replying at last to the wishes, the howls and the late-night
// promises of everyone staring up at it: funny on one read, wry and old,
// with the turn arriving before the line ends. The line below answers
// all three (wishes, howls, promises) and saves its sting for the end:
// the wolves, it turns out, are the only ones who keep their promises.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon has been addressed in three ways across the ages: wishes,
// howls and late-night promises. Hold them as data and compose the
// first sentence from them, so the line is built the way it is heard —
// one appeal after another — rather than stored as a single literal.
const APPEALS = ["wish", "howl", "3 a.m. promise"] as const;

// The turn, saved for the end: of everyone who ever spoke to the Moon,
// the wolves are the ones who keep their word.
const CLOSING = "The wolves keep theirs.";

const LINE = `I've heard ${APPEALS.map((appeal) => `every ${appeal}`).join(", ")}. ${CLOSING}`;

function main(): void {
  // The gate counts characters, so hold the line to the brief's cap;
  // it must also stay a single line, with no stray newline sneaking in.
  if (LINE.length < 1 || LINE.length > 240 || LINE.includes("\n")) {
    throw new Error(`entry must be one line of 1-240 characters, got ${LINE.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
