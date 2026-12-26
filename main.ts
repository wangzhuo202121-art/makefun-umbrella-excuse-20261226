// Entry program for the make.fun umbrella-excuse bounty (Node 22, no deps).
// The grader runs this file and reads one sentence from /output/entry.txt:
// the excuse the umbrella itself would give for giving up in the storm.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse =
  'In my defense, after a hundred unpaid drizzles, that sideways gust at the crosswalk offered me a promotion to satellite dish while you ran for the bus, and the benefits looked better.';

// The gate takes 1-200 characters of UTF-8 text, one sentence only, so the
// program refuses to write anything that would be judged invalid.
if (excuse.length < 1 || excuse.length > 200 || /[.!?].+\S/.test(excuse)) {
  console.error(`excuse must be one sentence of at most 200 characters, got ${excuse.length}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse + '\n', 'utf8');
