// The End Is Nigh: Funniest Doomsday Prediction
// Entry program: writes one line — a predicted end-of-the-world day with a
// short funny reason — to /output/entry.txt.
//
// Candidate lines considered (strongest picked):
// 1. "March 14, 2027: the world ends on Pi Day, when mathematicians find the
//    last digit of pi and the universe, out of numbers, quietly powers
//    down."  <-- PICKED: the date IS the joke (Pi Day = the last digit of pi),
//    the cause is fresh, and the punch lands in one tight line.
// 2. "November 11, 2027: the world ends at 11:11, when humanity makes the
//    same wish at once and the universe, too polite to say no, grants it."
// 3. "February 29, 2028: the world ends on Leap Day, when time finally trips
//    over the extra day it never asked for and faceplants into eternity."
// 4. "June 21, 2028: the world ends on the longest day of the year, when the
//    sun, tired of overtime, clocks out at noon and never clocks back in."
// 5. "January 1, 2028: the world ends when everyone's New Year's resolutions
//    come due at once and the planet files for bankruptcy."
// 6. "October 31, 2027: the world ends on Halloween, when humanity's
//    collective costume - pretending to be adults - slips and the planet
//    dies of embarrassment."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "March 14, 2027: the world ends on Pi Day, when mathematicians find the last digit of pi and the universe, out of numbers, quietly powers down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
