// main.ts — copy the rendered front page to /output/entry.png.
// No network, no randomness: the output is byte-identical on every run.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');

let outDir = '/output';
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(here, 'output');
  mkdirSync(outDir, { recursive: true });
}

copyFileSync(src, join(outDir, 'entry.png'));
