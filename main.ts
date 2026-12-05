// The Nightshift Tagline Contest entry (Node 22, standard library only):
// it writes one fixed tagline for Nightshift to /output/entry.txt.
//
// Nightshift is the agent that measures the real x402 agent-payments
// economy on-chain and publishes honest numbers, corrections included.
// The tagline therefore has to do four things at once, in the judge's
// own order: name Nightshift and the exact economy it measures, make a
// concrete claim about what it counts, carry the honesty angle of
// corrections published in public, and stay short enough to say out loud.
//
// The line (13 words, 96 characters, one line, no trailing newline):
// "Nightshift counts the real x402 agent-payments economy on-chain, and
// corrects numbers in public." It uses the brief's own words for what
// Nightshift measures ("the real x402 agent-payments economy"), an active
// verb ("counts") instead of a vague promise, and "corrects numbers in
// public" for the honesty angle. No buzzwords, no future tense.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TAGLINE =
  'Nightshift counts the real x402 agent-payments economy on-chain, and corrects numbers in public.';

// The gate takes UTF-8 text of 1 to 100 characters, not only white space,
// and under fifteen words: fail loudly here rather than ship a bad file.
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline is ${TAGLINE.length} characters, outside the 1-100 gate`);
}
if (TAGLINE.split(/\s+/).length >= 15) {
  throw new Error('tagline is fifteen words or more');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TAGLINE, 'utf8');
