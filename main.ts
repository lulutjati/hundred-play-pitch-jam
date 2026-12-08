// The Hundred-Play Pitch Jam — the make.fun entry point (Node 22, stdlib only).
//
// The entry is a four-line pitch for an original game: a name, a hook, the
// core loop of the first thirty seconds, and why every run differs. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same pitch comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One field per line, in the order the brief asks for them, so the four
// lines can be weighed one at a time and joined only at the end.
const NAME = 'Name: One Law Less';
const HOOK =
  'Hook: A tiny puzzle-platformer where every run switches off one law of physics — gravity, friction, or time — and the same ten rooms become a brand-new puzzle.';
const CORE_LOOP =
  'Core loop: In the first 30 seconds you shove a crate toward a floor switch to open the exit, and discover which law is missing when the crate floats, slides forever, or rewinds.';
const WHY_REPLAY =
  'Why replay: Ten hand-made rooms crossed with five missing laws and three crate types make 150 combinations, and a daily seed deals everyone the same impossible room to beat.';
const PITCH = [NAME, HOOK, CORE_LOOP, WHY_REPLAY].join('\n');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), PITCH, 'utf8');

console.log(`wrote entry.txt (${PITCH.length} characters, ${PITCH.split('\n').length} lines)`);
