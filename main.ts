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

const LINE =
  "I've heard every wish, every howl, every 3 a.m. promise. The wolves keep theirs.";

function main(): void {
  // The gate counts characters, so hold the line to the brief's cap.
  if (LINE.length < 1 || LINE.length > 240) {
    throw new Error(`entry line must be 1-240 characters, got ${LINE.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
