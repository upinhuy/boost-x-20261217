// Entry program for the Boost-X daily bounty (Node 22, standard library only).
// The entry itself is the four X posts listed in POSTS.json; this program only
// hands that list to the grader by copying it into the output directory.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  // A missing POSTS.json must fail loudly: the grader refuses an entry whose
  // program exits with an error, so never silently succeed with no output.
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
