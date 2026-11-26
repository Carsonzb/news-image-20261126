// news-image-20261126 entry (Node 22, standard library only):
// the image is entry.png beside this file; the program copies it
// to /output/entry.png. No network, no timestamps, deterministic.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
if (!existsSync(src)) throw new Error('entry.png missing beside main.ts');
const size = statSync(src).size;
if (size > 1024 * 1024) throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
