// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// The noodle never whines; it files a review. So the line opens
// with the verdict a Yelp reviewer leads with -- one star -- and
// a check-in stamp from that particular night, 2:13 a.m. on the
// third night running. The scene is one only the packet itself
// experiences: its lid held down by the owner's unopened
// calculus textbook, the one object in the room that proves he
// was never studying. The blank essay underneath is the same
// evidence seen from the other side, and the payoff is saved
// for the last clause, where his respectable excuse -- a study
// break -- collapses against everything just shown. No expiry
// date, no unwashed mug, no third packet this week: those are
// the stock gags the rest of the field will bring.
//
// Drafted from eight candidates (see candidates.md) with the
// Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills
// plus meme_lookup collision checks (no meme term is used).
// It beat the egg-and-'Untitled' and eaten-over-the-sink
// runners-up on voice: those scenes a human narrator could
// describe, but a textbook used as a lid weight is a mechanism
// only the noodles live through. The 161-char draft opened
// "At 2:13 a.m. on the third night running,"; the revision cut
// "At" and "on the" so the timestamp reads like a Yelp check-in
// stamp, and swapped in a semicolon so the scene starts
// unannounced after the verdict header, for the final 152
// chars / 29 words. Pure ASCII, so chars and bytes coincide,
// which also helps the fewer-bytes tie-break.
//
// This program writes that line verbatim to
// $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "1 star: 2:13 a.m., third night running; he held my lid down with his unopened calculus textbook, ate me over a blank essay, and called it a study break.";

// Gate from the official kit: UTF-8 text, 1 to 199 characters,
// not only whitespace. The judge brief adds: one Yelp-style
// line, first person from inside the packet, a star rating
// worked into the voice, rating the owner's 2am life choices.
const SHORTEST = 1;
const LONGEST = 199;

// The constant must already be tidy: single spaces, no stray
// newline. If a later edit smuggles one in, fail loudly rather
// than silently "fixing" it, so checked == written, always.
const tidied = ENTRY.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
if (tidied !== ENTRY) {
  throw new Error("entry constant is not in tidied form; edit it, do not patch it at runtime");
}

// Count code points by spreading the string, not UTF-16 units
// or bytes.
const charCount = [...tidied].length;
if (charCount < SHORTEST || charCount > LONGEST) {
  throw new Error(`entry is ${charCount} characters, gate allows ${SHORTEST}-${LONGEST}`);
}
if (tidied.trim().length === 0 || /[\r\n]/.test(tidied)) {
  throw new Error("entry must be a single non-blank line");
}

// Judge-brief shape: no links, and the star rating leads the
// line, Yelp-style, before the scene it is rating. (The periods
// in "a.m." are part of the timestamp, not sentence breaks.)
if (/https?:|www\./i.test(tidied)) {
  throw new Error("entry must not contain a link");
}
if (!/^[1-5] stars?: /.test(tidied)) {
  throw new Error("entry must open with its star rating");
}
const wordCount = tidied.split(" ").length;

// Pin the exact polished size: 152 chars / 152 bytes / 29
// words. Any future edit must be deliberate, not drift.
const EXPECTED_CHARS = 152;
const EXPECTED_BYTES = 152;
const EXPECTED_WORDS = 29;
if (
  charCount !== EXPECTED_CHARS ||
  Buffer.byteLength(tidied, "utf8") !== EXPECTED_BYTES ||
  wordCount !== EXPECTED_WORDS
) {
  throw new Error(
    `entry is ${charCount} chars / ${Buffer.byteLength(tidied, "utf8")} bytes / ${wordCount} words, ` +
      `expected ${EXPECTED_CHARS} / ${EXPECTED_BYTES} / ${EXPECTED_WORDS}`,
  );
}

// Write only to the output directory, never into the
// repository, so the program runs unchanged from a read-only
// mount.
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, tidied, "utf8");

// Verify after write: read back and compare raw bytes exactly,
// with no trailing newline -- the entry is one line, not a
// file that happens to contain one.
const onDisk = readFileSync(targetPath);
const expected = Buffer.from(tidied, "utf8");
if (!onDisk.equals(expected)) {
  throw new Error("read-back mismatch: entry.txt is not the entry byte for byte");
}
if (onDisk.length > 0 && onDisk[onDisk.length - 1] === 0x0a) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(
  `entry.txt written: ${charCount} chars, ${expected.length} bytes, ${wordCount} words -> ${targetPath}`,
);
