// Entry for the make.fun boost-x-daily-20261202-0600 bounty (Node 22, standard
// library only): it copies POSTS.json from the repository root to the output
// directory and exits 0, which is all the program has to do. The entry is the
// posts themselves: four posts of our own on X, all from @music199512, each
// quoting a different one of make.fun's newest posts on x.com/makefunai, each
// carrying make.fun / @makefunai and the play code
// makefun-parade-anemone-microbe in its own words. The house reads POSTS.json
// from the repository and the reposts, quotes and likes from X. Nothing this
// program writes is scored.
//
// The POSTS.json this repository ships holds a placeholder address, so the
// house refuses it as it stands, before grading. The real post addresses are
// filled in once the four X posts are published.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  const error = err as NodeJS.ErrnoException;
  if (error.code === 'ENOENT') {
    console.error(`POSTS.json not found in ${BOT_DIR} — publish the X posts and fill in POSTS.json first.`);
  } else {
    console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${error.message}`);
  }
  process.exit(1);
}
