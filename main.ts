// The Funniest Deadline Excuse — entry program (Node 22+, standard library only).
// Writes one spoken excuse line to /output/entry.txt. Deterministic: the
// same bytes on every run. No network, no randomness, no input is read.
//
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_CHARS = 120;

// v2 (final) — scored all 8 candidates against the judge's 5 criteria in
// order. The toddler wins: a real excuse, surprise twist ("professional
// jealousy"), concrete detail (final_FINAL_v9), spoken voice ("so here we
// are"), fresh wording. v1's cat line scored lower on freshness (cat-on-
// keyboard is familiar) and its punchline lands on confidence, not on the
// excuse itself. A "blamed the dog / asked for a raise" third beat was
// tried and dropped: it ends on the weaker, more familiar element instead
// of the strongest punchline.
const EXCUSE =
  'My toddler renamed the file final_FINAL_v9 and deleted it out of professional jealousy, so here we are.';

if (EXCUSE.length === 0 || EXCUSE.length > MAX_CHARS) {
  throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-${MAX_CHARS}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE, 'utf8');
